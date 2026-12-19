from flask import Blueprint, jsonify, request
import os
import hashlib
from ..models import Dataset, Model, InferenceRecord, VerificationHistory
from .. import db

verification_bp = Blueprint('verification', __name__)

# Helper to compute SHA-256 of a file
def compute_sha256(file_path):
    hash_sha256 = hashlib.sha256()
    with open(file_path, 'rb') as f:
        for chunk in iter(lambda: f.read(4096), b''):
            hash_sha256.update(chunk)
    return hash_sha256.hexdigest()

@verification_bp.route('/verify/dataset/<int:dataset_id>', methods=['POST'])
def verify_dataset(dataset_id):
    ds = Dataset.query.get_or_404(dataset_id)
    upload_folder = os.path.join(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')), 'uploads')
    file_path = os.path.join(upload_folder, ds.filename)
    if not os.path.exists(file_path):
        return jsonify({'error': 'File not found on server'}), 404
    current_hash = compute_sha256(file_path)
    status = 'VERIFIED' if current_hash == ds.sha256 else 'TAMPERED'
    ds.verification_status = status
    db.session.commit()
    vh = VerificationHistory(
        record_type='dataset',
        reference_id=ds.id,
        status=status,
        details=f'Original: {ds.sha256}, Current: {current_hash}'
    )
    db.session.add(vh)
    db.session.commit()
    return jsonify({'dataset_id': ds.id, 'status': status, 'original_hash': ds.sha256, 'current_hash': current_hash}), 200

@verification_bp.route('/verify/model/<int:model_id>', methods=['POST'])
def verify_model(model_id):
    model = Model.query.get_or_404(model_id)
    model_hash = hashlib.sha256(f"{model.name}:{model.version}".encode()).hexdigest()
    status = 'VERIFIED' if model.tx_hash else 'NOT_ON_CHAIN'
    model.verification_status = status
    db.session.commit()
    vh = VerificationHistory(
        record_type='model',
        reference_id=model.id,
        status=status,
        details='Model hash verification not applicable; status based on blockchain registration.'
    )
    db.session.add(vh)
    db.session.commit()
    return jsonify({'model_id': model.id, 'status': status, 'model_hash': model_hash, 'tx_hash': model.tx_hash}), 200

@verification_bp.route('/verify/inference/<int:inference_id>', methods=['POST'])
def verify_inference(inference_id):
    inf = InferenceRecord.query.get_or_404(inference_id)
    output_folder = os.path.join(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')), 'outputs')
    matching_file = None
    for fname in os.listdir(output_folder):
        if fname.lower().endswith(('.png', '.jpg', '.jpeg')):
            fpath = os.path.join(output_folder, fname)
            cur_hash = compute_sha256(fpath)
            if cur_hash == inf.output_sha256:
                matching_file = fpath
                break
    if not matching_file:
        return jsonify({'error': 'Output file not found for verification'}), 404
    current_hash = compute_sha256(matching_file)
    status = 'VERIFIED' if current_hash == inf.output_sha256 else 'TAMPERED'
    inf.verification_status = status
    db.session.commit()
    vh = VerificationHistory(
        record_type='inference',
        reference_id=inf.id,
        status=status,
        details=f'Original: {inf.output_sha256}, Current: {current_hash}'
    )
    db.session.add(vh)
    db.session.commit()
    return jsonify({'inference_id': inf.id, 'status': status, 'original_hash': inf.output_sha256, 'current_hash': current_hash}), 200
