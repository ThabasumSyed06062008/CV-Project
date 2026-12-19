from flask import Blueprint, request, jsonify, current_app
from ..models import BlockchainRecord, Contributor, User
from .. import db
from ..blockchain import register_asset, verify_asset
from datetime import datetime
import uuid

blockchain_bp = Blueprint('blockchain', __name__)

def _generate_asset_id():
    # Use UUID4 hex without hyphens
    return uuid.uuid4().hex

@blockchain_bp.route('/blockchain/register', methods=['POST'])
def register():
    data = request.get_json()
    asset_type = data.get('asset_type')  # e.g., 'dataset', 'model', 'inference'
    asset_hash = data.get('hash')
    contributor_name = data.get('contributor')
    if not all([asset_type, asset_hash, contributor_name]):
        return jsonify({'error': 'Missing required fields'}), 400

    # Resolve contributor to an address (simplified: use first Ganache account)
    # In a real app, map contributor to an Ethereum address stored in DB.
    contributor_address = data.get('contributor_address')
    if not contributor_address:
        # fallback to first account placeholder
        contributor_address = '0x' + '0'*40

    asset_id = _generate_asset_id()
    try:
        tx_hash = register_asset(asset_id, asset_hash, asset_type, contributor_address)
    except Exception as e:
        # Connection issue or contract error
        return jsonify({'error': str(e)}), 503

    # Store in SQLite
    record = BlockchainRecord(
        asset_id=asset_id,
        asset_type=asset_type,
        asset_hash=asset_hash,
        contributor=contributor_name,
        tx_hash=tx_hash,
        verification_status='PENDING',
        timestamp=datetime.utcnow()
    )
    db.session.add(record)
    db.session.commit()
    return jsonify({'asset_id': asset_id, 'tx_hash': tx_hash, 'status': 'REGISTERED'}), 201

@blockchain_bp.route('/blockchain/verify/<asset_id>', methods=['GET'])
def verify(asset_id):
    record = BlockchainRecord.query.filter_by(asset_id=asset_id).first_or_404()
    try:
        verified = verify_asset(record.asset_id, record.asset_hash)
    except Exception as e:
        return jsonify({'error': str(e)}), 503
    record.verification_status = 'VERIFIED' if verified else 'TAMPERED'
    db.session.commit()
    return jsonify({
        'asset_id': record.asset_id,
        'verified': verified,
        'tx_hash': record.tx_hash,
        'asset_hash': record.asset_hash,
        'verification_status': record.verification_status
    })

@blockchain_bp.route('/blockchain/ledger', methods=['GET'])
def ledger():
    records = BlockchainRecord.query.order_by(BlockchainRecord.timestamp.desc()).all()
    result = []
    for r in records:
        result.append({
            'asset_id': r.asset_id,
            'asset_type': r.asset_type,
            'asset_hash': r.asset_hash,
            'contributor': r.contributor,
            'timestamp': r.timestamp.isoformat(),
            'tx_hash': r.tx_hash,
            'verification_status': r.verification_status
        })
    return jsonify(result)
