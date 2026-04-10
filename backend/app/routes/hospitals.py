from flask import Blueprint, jsonify
import random

bp = Blueprint('hospitals', __name__)

@bp.route('/availability', methods=['GET'])
def get_hospitals():
    # Mock data for hospital wait times
    hospitals = [
        {"id": 1, "name": "City General Hospital", "wait_time_mins": 15, "distance_km": 2.4, "coords": [40.7128, -74.0060]},
        {"id": 2, "name": "Mercy Care Center", "wait_time_mins": 5, "distance_km": 4.1, "coords": [40.7308, -73.9973]},
        {"id": 3, "name": "St. Jude's Medical", "wait_time_mins": 45, "distance_km": 6.8, "coords": [40.7589, -73.9851]}
    ]
    return jsonify(hospitals), 200
