from flask import Blueprint, request, jsonify
from ..models import Contributor, ActivityLog
from .. import db

contributor_bp = Blueprint('contributor', __name__)

@contributor_bp.route('/contributors', methods=['GET'])
def list_contributors():
    contributors = Contributor.query.all()
    result = []
    for c in contributors:
        result.append({
            'id': c.id,
            'name': c.name,
            'email': c.email,
            'commits': c.commits,
            'reputation': c.reputation,
            'created_at': c.created_at.isoformat()
        })
    return jsonify(result), 200

@contributor_bp.route('/contributors', methods=['POST'])
def create_contributor():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    if not name or not email:
        return jsonify({'error': 'Name and email required'}), 400
    if Contributor.query.filter_by(email=email).first():
        return jsonify({'error': 'Email already exists'}), 409
    contributor = Contributor(name=name, email=email, commits=data.get('commits', 0), reputation=data.get('reputation', 0))
    db.session.add(contributor)
    db.session.commit()
    log = ActivityLog(user_id=None, action='create_contributor', extra=email)
    db.session.add(log)
    db.session.commit()
    return jsonify({'message': 'Contributor created', 'contributor_id': contributor.id}), 201

@contributor_bp.route('/contributors/<int:contributor_id>', methods=['PUT'])
def update_contributor(contributor_id):
    contributor = Contributor.query.get_or_404(contributor_id)
    data = request.get_json()
    contributor.name = data.get('name', contributor.name)
    contributor.email = data.get('email', contributor.email)
    contributor.commits = data.get('commits', contributor.commits)
    contributor.reputation = data.get('reputation', contributor.reputation)
    db.session.commit()
    log = ActivityLog(user_id=None, action='update_contributor', extra=str(contributor_id))
    db.session.add(log)
    db.session.commit()
    return jsonify({'message': 'Contributor updated'}), 200

@contributor_bp.route('/contributors/<int:contributor_id>', methods=['DELETE'])
def delete_contributor(contributor_id):
    contributor = Contributor.query.get_or_404(contributor_id)
    db.session.delete(contributor)
    db.session.commit()
    log = ActivityLog(user_id=None, action='delete_contributor', extra=str(contributor_id))
    db.session.add(log)
    db.session.commit()
    return jsonify({'message': 'Contributor deleted'}), 200
