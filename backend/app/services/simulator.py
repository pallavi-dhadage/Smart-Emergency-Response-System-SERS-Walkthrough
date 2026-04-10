import time
import random
import json
import threading
from app import socketio

def simulate_vitals():
    """Background thread to simulate streaming vitals from a wearable device"""
    patient_id = 'P-10023'
    base_hr = 70
    base_spo2 = 98
    
    while True:
        # Normal fluctuation
        hr = base_hr + random.randint(-5, 5)
        spo2 = base_spo2 - random.randint(0, 2)
        motion = 'walking' if random.random() > 0.5 else 'still'
        
        # 1% chance of anomaly
        is_emergency = False
        if random.random() < 0.01:
            hr = 135
            spo2 = 88
            motion = 'fall_detected'
            is_emergency = True
            
        data = {
            'patient_id': patient_id,
            'timestamp': time.time() * 1000,
            'heart_rate': hr,
            'spo2': spo2,
            'motion': motion,
            'gps': [40.7128 + random.uniform(-0.01, 0.01), -74.0060 + random.uniform(-0.01, 0.01)]
        }
        
        socketio.emit('vitals_stream', data)
        
        if is_emergency:
            socketio.emit('anomaly_detected', {
                'patient_id': patient_id,
                'vitals': data,
                'message': 'Potential cardiac event and fall detected'
            })
            
        time.sleep(1.0) # 1 update per second

def start_simulator():
    thread = threading.Thread(target=simulate_vitals)
    thread.daemon = True
    thread.start()
