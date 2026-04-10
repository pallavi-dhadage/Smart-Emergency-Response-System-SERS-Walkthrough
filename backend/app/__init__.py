from flask import Flask
from flask_cors import CORS
from flask_socketio import SocketIO

socketio = SocketIO(cors_allowed_origins="*")

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    # Configure app here (e.g., database URI, etc.)
    # In a real scenario, use environment variables
    
    # Initialize extensions
    socketio.init_app(app)
    
    # Register blueprints
    from .routes.emergency import bp as emergency_bp
    from .routes.devices import bp as devices_bp
    from .routes.hospitals import bp as hospitals_bp
    
    app.register_blueprint(emergency_bp, url_prefix='/api/emergency')
    app.register_blueprint(devices_bp, url_prefix='/api/devices')
    app.register_blueprint(hospitals_bp, url_prefix='/api/hospitals')
    
    @app.route('/health')
    def health_check():
        return {'status': 'healthy', 'service': 'sers-backend'}
        
    return app
