import os
import uuid
from flask import Blueprint, request, jsonify, current_app, send_from_directory
from werkzeug.utils import secure_filename
from ..models import Dataset, ActivityLog
from .. import db

dataset_bp = Blueprint('dataset', __name__)

# Ensure an uploads directory exists
UPLOAD_FOLDER = os.path.join(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')), 'uploads')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@dataset_bp.route('/datasets', methods=['POST'])
def upload_dataset():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    filename = secure_filename(file.filename)
    file_path = os.path.join(UPLOAD_FOLDER, filename)
    file.save(file_path)
    size = os.path.getsize(file_path)
    # Compute SHA-256 using the same utility as frontend (optional here, we compute here as example)
    import hashlib
    with open(file_path, 'rb') as f:
        sha256 = hashlib.sha256(f.read()).hexdigest()
    # Create Dataset record
    dataset = Dataset(
        filename=filename,
        file_type=os.path.splitext(filename)[1].lstrip('.'),
        size_bytes=size,
        sha256=sha256,
        uploaded_by=None
    )
    db.session.add(dataset)
    db.session.commit()
    # Log activity
    log = ActivityLog(user_id=None, action='upload_dataset', extra=filename)
    db.session.add(log)
    db.session.commit()
    # Register asset on blockchain
    from ..blockchain import register_asset
    try:
        tx_hash = register_asset(str(uuid.uuid4().hex), sha256, 'dataset', '0x' + '0'*40)
    except Exception as e:
        tx_hash = None
    # Store blockchain info (optional, could be separate endpoint)
    # Return response including tx_hash if available
    return jsonify({'message': 'Dataset uploaded', 'dataset_id': dataset.id, 'sha256': sha256, 'tx_hash': tx_hash}), 201

@dataset_bp.route('/datasets', methods=['GET'])
def list_datasets():
    datasets = Dataset.query.all()
    result = []
    for d in datasets:
        result.append({
            'id': d.id,
            'filename': d.filename,
            'size_bytes': d.size_bytes,
            'sha256': d.sha256,
            'uploaded_at': d.uploaded_at.isoformat()
        })
    return jsonify(result), 200

@dataset_bp.route('/datasets/<int:dataset_id>/download', methods=['GET'])
def download_dataset(dataset_id):
    ds = Dataset.query.get_or_404(dataset_id)
    return send_from_directory(UPLOAD_FOLDER, ds.filename, as_attachment=True)
