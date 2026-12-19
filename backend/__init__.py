from flask import Flask, render_template
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager
from flask_cors import CORS
from .config import Config

# extensions
db = SQLAlchemy()
login_manager = LoginManager()

def create_app():
    # Serve the existing frontend static files (index.html, css, js) from the project root
    app = Flask(__name__, static_folder='../', static_url_path='')
    app.config.from_object(Config)

    # initialise extensions
    db.init_app(app)
    login_manager.init_app(app)
    CORS(app, origins=app.config.get('CORS_ORIGINS', '*'))

    # import and register blueprints
    from .routes.auth import auth_bp
    from .routes.dashboard import dashboard_bp
    from .routes.dataset import dataset_bp
    from .routes.model import model_bp
    from .routes.contributor import contributor_bp
    from .routes.verification import verification_bp
    from .routes.audit import audit_bp
    from .routes.inference import inference_bp
from .routes.blockchain import blockchain_bp

    app.register_blueprint(auth_bp, url_prefix='/api')
    app.register_blueprint(dashboard_bp, url_prefix='/api')
    app.register_blueprint(dataset_bp, url_prefix='/api')
    app.register_blueprint(model_bp, url_prefix='/api')
    app.register_blueprint(contributor_bp, url_prefix='/api')
    app.register_blueprint(verification_bp, url_prefix='/api')
    app.register_blueprint(audit_bp, url_prefix='/api')

    @app.route('/api/health')
    def health():
        return {"status": "ok"}
@app.route('/inference')
def inference_page():
    return render_template('inference.html')

    return app
