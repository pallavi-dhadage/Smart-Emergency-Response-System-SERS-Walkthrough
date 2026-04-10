import eventlet
eventlet.monkey_patch()

from app import create_app, socketio
from app.services.simulator import start_simulator

app = create_app()

if __name__ == '__main__':
    start_simulator()
    socketio.run(app, host='0.0.0.0', port=5000, debug=True, use_reloader=False)
