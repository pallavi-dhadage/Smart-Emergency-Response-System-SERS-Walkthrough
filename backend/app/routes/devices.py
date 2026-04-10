from flask import Blueprint, jsonify, request

bp = Blueprint('devices', __name__)

# In-memory store for device tracking
devices = {}

@bp.route('/register', methods=['POST'])
def register_device():
    data = request.json
    device_id = data.get('device_id')
    patient_id = data.get('patient_id')
    
    devices[device_id] = {
        'patient_id': patient_id,
        'status': 'active'
    }
    
    return jsonify({
        'status': 'registered',
        'device_id': device_id
    }), 201

@bp.route('/status', methods=['GET'])
def get_devices():
    return jsonify(devices), 200
