from flask import Blueprint, request, jsonify, current_app
from flask_login import login_user, logout_user, login_required, current_user
from ..models import User, ActivityLog
from .. import db, login_manager

auth_bp = Blueprint('auth', __name__)

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    if not username or not password:
        return jsonify({'error': 'Missing username or password'}), 400
    if User.query.filter_by(username=username).first():
        return jsonify({'error': 'Username already exists'}), 409
    user = User(username=username)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    # log activity
    log = ActivityLog(user_id=user.id, action='register')
    db.session.add(log)
    db.session.commit()
    return jsonify({'message': 'User registered', 'user_id': user.id}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    user = User.query.filter_by(username=username).first()
    if user and user.check_password(password):
        login_user(user)
        log = ActivityLog(user_id=user.id, action='login')
        db.session.add(log)
        db.session.commit()
        return jsonify({'message': 'Logged in', 'user_id': user.id}), 200
    return jsonify({'error': 'Invalid credentials'}), 401

@auth_bp.route('/logout', methods=['POST'])
@login_required
def logout():
    user_id = current_user.id
    logout_user()
    log = ActivityLog(user_id=user_id, action='logout')
    db.session.add(log)
    db.session.commit()
    return jsonify({'message': 'Logged out'}), 200
