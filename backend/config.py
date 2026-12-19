import os
from dotenv import load_dotenv

# Load environment variables from a .env file if present
load_dotenv()

class Config:
    # Secret key for session management – generate a random one for production
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-secret-key')
    # SQLite database path – stored in the project root
    BASEDIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL', f"sqlite:///{os.path.join(BASEDIR, 'app.db')}")
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    # CORS – allow the frontend (http://localhost:8000) by default
    CORS_ORIGINS = os.getenv('CORS_ORIGINS', 'http://localhost:8000')
    # ---------- YOLO and upload settings ----------
    YOLO_MODEL_NAME = os.getenv('YOLO_MODEL_NAME', 'yolov8n')  # identifier for the model
    YOLO_MODEL_PATH = os.getenv('YOLO_MODEL_PATH', os.path.join(BASEDIR, 'models', 'yolov8n.pt'))
    YOLO_USE_MOCK = os.getenv('YOLO_USE_MOCK', 'False').lower() in ('true', '1', 'yes')
    # File upload validation
    ALLOWED_IMAGE_EXTENSIONS = {'png', 'jpg', 'jpeg'}
    MAX_CONTENT_LENGTH = 10 * 1024 * 1024  # 10 MiB upload limit
