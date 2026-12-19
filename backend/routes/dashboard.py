from flask import Blueprint, jsonify, render_template
from ..models import User, Dataset, Model, Contributor, InferenceRecord, BlockchainRecord, VerificationHistory, ActivityLog
from .. import db

dashboard_bp = Blueprint('dashboard', __name__)

@dashboard_bp.route('/demo', methods=['GET'])
def demo_page():
    """Render the tamper detection demonstration page."""
    return render_template('demo.html')

@dashboard_bp.route('/dashboard', methods=['GET'])
def get_stats():
    """Return aggregated statistics for the dashboard UI."""
    stats = {
        'users': User.query.count(),
        'datasets': Dataset.query.count(),
        'models': Model.query.count(),
        'contributors': Contributor.query.count(),
        'inference_records': InferenceRecord.query.count(),
        'blockchain_records': BlockchainRecord.query.count(),
        'verification_history': VerificationHistory.query.count(),
        'activity_logs': ActivityLog.query.count(),
        'verified_datasets': Dataset.query.filter_by(verification_status='VERIFIED').count(),
        'tampered_datasets': Dataset.query.filter_by(verification_status='TAMPERED').count(),
        'verified_models': Model.query.filter_by(verification_status='VERIFIED').count(),
        'tampered_models': Model.query.filter_by(verification_status='TAMPERED').count(),
        'verified_inferences': InferenceRecord.query.filter_by(verification_status='VERIFIED').count(),
        'tampered_inferences': InferenceRecord.query.filter_by(verification_status='TAMPERED').count()
    }
    return jsonify(stats), 200
from ..models import User, Dataset, Model, Contributor, InferenceRecord, BlockchainRecord, VerificationHistory, ActivityLog
from .. import db

dashboard_bp = Blueprint('dashboard', __name__)

@dashboard_bp.route('/demo', methods=['GET'])
def demo_page():
    return render_template('demo.html')

    stats = {
        'users': User.query.count(),
        'datasets': Dataset.query.count(),
        'models': Model.query.count(),
        'contributors': Contributor.query.count(),
        'inference_records': InferenceRecord.query.count(),
        'blockchain_records': BlockchainRecord.query.count(),
        'verification_history': VerificationHistory.query.count(),
        'activity_logs': ActivityLog.query.count(),
        'verified_datasets': Dataset.query.filter_by(verification_status='VERIFIED').count(),
        'tampered_datasets': Dataset.query.filter_by(verification_status='TAMPERED').count(),
        'verified_models': Model.query.filter_by(verification_status='VERIFIED').count(),
        'tampered_models': Model.query.filter_by(verification_status='TAMPERED').count(),
        'verified_inferences': InferenceRecord.query.filter_by(verification_status='VERIFIED').count(),
        'tampered_inferences': InferenceRecord.query.filter_by(verification_status='TAMPERED').count()
    }
    return jsonify(stats), 200
