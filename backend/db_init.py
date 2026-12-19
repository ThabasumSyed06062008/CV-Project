import os
from . import db
from .models import User, Contributor, Dataset, Model, InferenceRecord, BlockchainRecord, VerificationHistory, ActivityLog

def init_db():
    """Create all tables and optionally seed initial data."""
    db.create_all()
    # Example seed: admin user if not exists
    if not User.query.filter_by(username='admin').first():
        admin = User(username='admin')
        admin.set_password('admin123')
        db.session.add(admin)
        db.session.commit()
        print('Seeded admin user (username: admin, password: admin123)')

if __name__ == '__main__':
    from . import create_app
    app = create_app()
    with app.app_context():
        init_db()
