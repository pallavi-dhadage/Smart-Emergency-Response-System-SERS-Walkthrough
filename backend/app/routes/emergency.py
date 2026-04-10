from flask import Blueprint, jsonify, request
from app import socketio

bp = Blueprint('emergency', __name__)

@bp.route('/dispatch', methods=['POST'])
def dispatch_emergency():
    data = request.json
    emergency_type = data.get('type')
    location = data.get('location')
    vitals = data.get('vitals')
    
    # In a real system, this would trigger dispatch protocols
    # via Twilio or another telecom API
    
    # Emit alert to connected dashboard clients
    socketio.emit('emergency_alert', {
        'type': emergency_type,
        'location': location,
        'vitals': vitals,
        'status': 'dispatched',
        'eta': '5 mins'
    })
    
    return jsonify({
        'status': 'success',
        'message': f'Help dispatched for {emergency_type}',
        'eta': '5 mins'
    }), 200
