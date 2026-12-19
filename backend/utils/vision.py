import os
import hashlib
import json
import cv2
from flask import current_app

# Helper to check allowed image extensions
def allowed_image(filename):
    """Return True if the filename has an allowed image extension."""
    ext = os.path.splitext(filename)[1].lower().lstrip('.')
    allowed = current_app.config.get('ALLOWED_IMAGE_EXTENSIONS', {'png', 'jpg', 'jpeg'})
    return ext in allowed

def compute_sha256(file_path, chunk_size=8192):
    """Compute SHA-256 hash of a file, reading in chunks."""
    sha256 = hashlib.sha256()
    with open(file_path, 'rb') as f:
        while True:
            data = f.read(chunk_size)
            if not data:
                break
            sha256.update(data)
    return sha256.hexdigest()

def run_yolo(image_path):
    """Run YOLO detection on the given image path.
    Returns a list of detections where each detection is a dict:
    {'box': [x1, y1, x2, y2], 'name': class_name, 'confidence': score}
    """
    try:
        from ultralytics import YOLO
    except ImportError as e:
        raise RuntimeError('YOLO library not installed')

    model_path = current_app.config.get('YOLO_MODEL_PATH')
    # Load model; YOLO will download weights if path does not exist and internet is available
    model = YOLO(model_path)
    results = model(image_path)
    detections = []
    for result in results:
        # result.boxes contains xyxy, conf, cls
        boxes = result.boxes
        if boxes is None:
            continue
        for i in range(len(boxes)):
            xyxy = boxes.xyxy[i].tolist()  # [x1, y1, x2, y2]
            conf = float(boxes.conf[i])
            cls_id = int(boxes.cls[i])
            class_name = model.names[cls_id] if hasattr(model, 'names') else str(cls_id)
            detections.append({
                'box': [int(coord) for coord in xyxy],
                'name': class_name,
                'confidence': round(conf, 4)
            })
    return detections

def mock_detections(image_path):
    """Return a deterministic mock detection for demonstration purposes."""
    # Return a single dummy detection covering the center of the image
    img = cv2.imread(image_path)
    h, w = img.shape[:2]
    box = [w // 4, h // 4, 3 * w // 4, 3 * h // 4]
    return [{
        'box': box,
        'name': 'object',
        'confidence': 0.99
    }]

def draw_boxes(image_path, detections, output_path):
    """Draw bounding boxes and labels on the image and save to output_path.
    `detections` is a list of dicts with keys 'box', 'name', 'confidence'.
    """
    img = cv2.imread(image_path)
    if img is None:
        raise FileNotFoundError(f"Image not found: {image_path}")
    for det in detections:
        x1, y1, x2, y2 = det['box']
        label = f"{det['name']} {det['confidence']*100:.1f}%"
        # Draw rectangle
        cv2.rectangle(img, (x1, y1), (x2, y2), (0, 255, 0), 2)
        # Put label
        cv2.putText(img, label, (x1, y1 - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 0), 2)
    cv2.imwrite(output_path, img)
    return output_path
