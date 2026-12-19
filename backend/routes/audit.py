from flask import Blueprint, jsonify
from ..models import ActivityLog
from .. import db

audit_bp = Blueprint('audit', __name__)

@audit_bp.route('/audit', methods=['GET'])
def get_audit_history():
    logs = ActivityLog.query.order_by(ActivityLog.timestamp.desc()).limit(100).all()
    result = []
    for log in logs:
        result.append({
            'id': log.id,
            'user_id': log.user_id,
            'action': log.action,
            'timestamp': log.timestamp.isoformat(),
            'extra': log.extra
        })
    return jsonify(result), 200
