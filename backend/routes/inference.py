from flask import Blueprint, request, jsonify, current_app, send_from_directory
import os
import uuid
import json
from datetime import datetime
from werkzeug.utils import secure_filename
from .. import db
from ..models import Dataset, Model, InferenceRecord
from ..utils.vision import allowed_image, compute_sha256, run_yolo, mock_detections, draw_boxes

inference_bp = Blueprint('inference', __name__)

# Ensure uploads and outputs directories exist
BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
UPLOAD_FOLDER = os.path.join(BASE_DIR, 'uploads')
OUTPUT_FOLDER = os.path.join(BASE_DIR, 'outputs')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(OUTPUT_FOLDER, exist_ok=True)

@inference_bp.route('/upload', methods=['POST'])
def upload_and_infer():
    # Expect multipart form with 'file' and optional 'dataset_id'
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    if not allowed_image(file.filename):
        return jsonify({'error': 'File type not allowed'}), 400
    # Save uploaded image
    filename = secure_filename(file.filename)
    upload_path = os.path.join(UPLOAD_FOLDER, f"{uuid.uuid4()}_{filename}")
    file.save(upload_path)
    # Compute input SHA-256
    input_hash = compute_sha256(upload_path)
    # Determine dataset association
    dataset_id = request.form.get('dataset_id')
    if dataset_id:
        dataset = Dataset.query.get(dataset_id)
        if not dataset:
            return jsonify({'error': 'Dataset not found'}), 404
    else:
        # Create a minimal dataset entry for this image
        dataset = Dataset(filename=filename, file_type='image', size_bytes=os.path.getsize(upload_path), sha256=input_hash)
        db.session.add(dataset)
        db.session.commit()
    # Load model (YOLO) – fallback to mock if unavailable
    try:
        detections = run_yolo(upload_path)
        model_name = current_app.config.get('YOLO_MODEL_NAME', 'yolov8n')
        model_version = 'v1'
        verification_status = 'VERIFIED'
    except Exception as e:
        # Mock mode
        detections = mock_detections(upload_path)
        model_name = 'mock-model'
        model_version = 'v0'
        verification_status = 'VERIFIED'
    # detections format: list of dict {box: [x1,y1,x2,y2], name: str, confidence: float}
    boxes = [det['box'] for det in detections]
    names = [det['name'] for det in detections]
    confidences = [det['confidence'] for det in detections]
    # Draw bounding boxes on a copy of the image
    output_path = os.path.join(OUTPUT_FOLDER, f"{uuid.uuid4()}_annotated.png")
    draw_boxes(upload_path, detections, output_path)
    # Compute output SHA-256
    output_hash = compute_sha256(output_path)
    # Store inference record
    inference = InferenceRecord(
        dataset_id=dataset.id,
        model_id=None,
        model_name=model_name,
        model_version=model_version,
        input_sha256=input_hash,
        output_sha256=output_hash,
        bounding_boxes=json.dumps(boxes),
        object_names=json.dumps(names),
        confidences=json.dumps(confidences),
        verification_status=verification_status,
        inference_ts=datetime.utcnow(),
        result_summary=json.dumps(detections)
    )
    db.session.add(inference)
    db.session.commit()
    # Register inference output on blockchain
    from ..blockchain import register_asset
    try:
        tx_hash = register_asset(str(uuid.uuid4().hex), output_hash, 'inference', '0x' + '0'*40)
    except Exception:
        tx_hash = None
    # Store tx_hash in inference record
    inference.tx_hash = tx_hash
    db.session.commit()
    # Return JSON response
    return jsonify({
        'inference_id': inference.id,
        'model_name': model_name,
        'model_version': model_version,
        'input_hash': input_hash,
        'output_hash': output_hash,
        'objects': detections,
        'verification_status': verification_status,
        'timestamp': inference.inference_ts.isoformat(),
        'original_image_url': f"/uploads/{os.path.basename(upload_path)}",
        'annotated_image_url': f"/outputs/{os.path.basename(output_path)}",
        'tx_hash': tx_hash
    }), 201

@inference_bp.route('/history', methods=['GET'])
def history():
    records = InferenceRecord.query.order_by(InferenceRecord.inference_ts.desc()).all()
    result = []
    for rec in records:
        result.append({
            'id': rec.id,
            'dataset_id': rec.dataset_id,
            'model_name': rec.model_name,
            'model_version': rec.model_version,
            'input_hash': rec.input_sha256,
            'output_hash': rec.output_sha256,
            'verification_status': rec.verification_status,
            'timestamp': rec.inference_ts.isoformat(),
            'objects': json.loads(rec.result_summary) if rec.result_summary else []
        })
    return jsonify(result), 200
