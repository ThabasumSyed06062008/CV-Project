from flask import Blueprint, request, jsonify
from ..models import Model, ActivityLog
from .. import db
import uuid
import hashlib

model_bp = Blueprint('model', __name__)

@model_bp.route('/models', methods=['POST'])
def register_model():
    data = request.get_json()
    name = data.get('name')
    version = data.get('version')
    accuracy = data.get('accuracy')
    if not name:
        return jsonify({'error': 'Model name required'}), 400
    model = Model(name=name, version=version, accuracy=accuracy, created_by=None)
    db.session.add(model)
    db.session.commit()
    # Compute deterministic hash for the model (e.g., hash of name+version)
    model_hash = hashlib.sha256(f"{name}:{version}".encode()).hexdigest()
    # Register on blockchain
    from ..blockchain import register_asset
    try:
        tx_hash = register_asset(str(uuid.uuid4().hex), model_hash, 'model', '0x' + '0'*40)
    except Exception:
        tx_hash = None
    # Update model record with blockchain info
    model.tx_hash = tx_hash
    model.verification_status = 'VERIFIED' if tx_hash else 'NOT_ON_CHAIN'
    db.session.commit()
    log = ActivityLog(user_id=None, action='register_model', extra=name)
    db.session.add(log)
    db.session.commit()
    return jsonify({
        'message': 'Model registered',
        'model_id': model.id,
        'tx_hash': tx_hash,
        'verification_status': model.verification_status
    }), 201

@model_bp.route('/models', methods=['GET'])
def list_models():
    models = Model.query.all()
    result = []
    for m in models:
        result.append({
            'id': m.id,
            'name': m.name,
            'version': m.version,
            'accuracy': m.accuracy,
            'created_at': m.created_at.isoformat()
        })
    return jsonify(result), 200
