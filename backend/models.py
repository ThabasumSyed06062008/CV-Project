from . import db
from flask_login import UserMixin
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime

class User(UserMixin, db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(150), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

class Contributor(db.Model):
    __tablename__ = 'contributors'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    commits = db.Column(db.Integer, default=0)
    reputation = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Dataset(db.Model):
    __tablename__ = 'datasets'
    id = db.Column(db.Integer, primary_key=True)  # Asset ID
    filename = db.Column(db.String(255), nullable=False)
    file_type = db.Column(db.String(100))
    size_bytes = db.Column(db.Integer)
    sha256 = db.Column(db.String(64))
    uploaded_by = db.Column(db.Integer, db.ForeignKey('users.id'))
    contributor_id = db.Column(db.Integer, db.ForeignKey('contributors.id'))
    uploaded_at = db.Column(db.DateTime, default=datetime.utcnow)
    # Blockchain integration fields
    tx_hash = db.Column(db.String(66), nullable=True)
    verification_status = db.Column(db.String(16), default='PENDING')
    # relationships
    contributor = db.relationship('Contributor', backref='datasets', lazy=True)
    uploader = db.relationship('User', backref='uploaded_datasets', lazy=True)

class Model(db.Model):
    __tablename__ = 'models'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    version = db.Column(db.String(50))
    accuracy = db.Column(db.Float)
    created_by = db.Column(db.Integer, db.ForeignKey('users.id'))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    # Blockchain integration fields
    tx_hash = db.Column(db.String(66), nullable=True)
    verification_status = db.Column(db.String(16), default='PENDING')

class InferenceRecord(db.Model):
    __tablename__ = 'inference_records'
    id = db.Column(db.Integer, primary_key=True)
    dataset_id = db.Column(db.Integer, db.ForeignKey('datasets.id'), nullable=False)
    model_id = db.Column(db.Integer, db.ForeignKey('models.id'), nullable=False)
    model_name = db.Column(db.String(150), nullable=False)
    model_version = db.Column(db.String(50), nullable=False)
    input_sha256 = db.Column(db.String(64), nullable=False)
    output_sha256 = db.Column(db.String(64), nullable=False)
    bounding_boxes = db.Column(db.Text, nullable=False)  # JSON list of [x1, y1, x2, y2]
    object_names = db.Column(db.Text, nullable=False)   # JSON list of strings
    confidences = db.Column(db.Text, nullable=False)    # JSON list of floats
    verification_status = db.Column(db.String(16), nullable=False, default='VERIFIED')
    # Blockchain integration field
    tx_hash = db.Column(db.String(66), nullable=True)
    inference_ts = db.Column(db.DateTime, default=datetime.utcnow)
    # Optional summary field for quick reference
    result_summary = db.Column(db.Text)

class BlockchainRecord(db.Model):
    __tablename__ = 'blockchain_records'
    id = db.Column(db.Integer, primary_key=True)
    asset_id = db.Column(db.String(64), nullable=False)
    asset_type = db.Column(db.String(50), nullable=False)
    asset_hash = db.Column(db.String(64), nullable=False)
    contributor = db.Column(db.String(150), nullable=False)
    tx_hash = db.Column(db.String(66), unique=True)  # 0x-prefixed tx hash
    verification_status = db.Column(db.String(16), default='PENDING')
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    # optional raw data for audit
    raw_data = db.Column(db.Text)

class VerificationHistory(db.Model):
    __tablename__ = 'verification_history'
    id = db.Column(db.Integer, primary_key=True)
    record_type = db.Column(db.String(50))  # e.g., 'integrity', 'inference'
    reference_id = db.Column(db.Integer)   # could point to dataset/model/inference
    status = db.Column(db.String(20))      # e.g., 'passed', 'failed'
    details = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class ActivityLog(db.Model):
    __tablename__ = 'activity_logs'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'))
    action = db.Column(db.String(255))
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    extra = db.Column(db.Text)
