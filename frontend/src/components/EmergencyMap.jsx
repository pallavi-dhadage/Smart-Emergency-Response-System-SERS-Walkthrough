import React, { useEffect, useState } from 'react';
import { Card } from 'react-bootstrap';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix for default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const defaultCenter = [40.7128, -74.0060]; // NY defaults

// Component to dynamically update map center
function UpdateMapCenter({ coords }) {
  const map = useMap();
  useEffect(() => {
    if (coords && coords.length === 2 && !isNaN(coords[0]) && !isNaN(coords[1])) {
      map.setView(coords, map.getZoom());
    }
  }, [coords, map]);
  return null;
}

const EmergencyMap = ({ vitals, alerts }) => {
  const [hospitals, setHospitals] = useState([]);
  
  useEffect(() => {
    // Fetch mock hospital wait times
    fetch('http://localhost:5000/api/hospitals/availability')
      .then(res => res.json())
      .then(data => setHospitals(data))
      .catch(console.error);
  }, []);

  const patientCoords = vitals?.gps || defaultCenter;
  const isEmergency = alerts && alerts.length > 0;

  return (
    <Card className="shadow-sm border-0 h-100">
      <Card.Body className="p-0" style={{ height: '500px', position: 'relative' }}>
        <MapContainer 
          center={patientCoords} 
          zoom={13} 
          style={{ height: '100%', width: '100%', borderRadius: 'var(--bs-border-radius)' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {vitals?.gps && (
            <React.Fragment>
              <UpdateMapCenter coords={vitals.gps} />
              <Marker position={vitals.gps}>
                <Popup>
                  <strong>Patient Location</strong><br/>
                  Moving: {vitals.motion}<br/>
                  HR: {vitals.heart_rate} bpm
                </Popup>
              </Marker>
            </React.Fragment>
          )}

          {hospitals.map(hospital => (
            <Marker key={hospital.id} position={hospital.coords}>
              <Popup>
                <strong>{hospital.name}</strong><br/>
                Distance: {hospital.distance_km} km<br/>
                Wait Time: <span className={hospital.wait_time_mins > 20 ? 'text-danger' : 'text-success'}>{hospital.wait_time_mins} mins</span>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        
        {isEmergency && (
          <div className="position-absolute bottom-0 start-0 w-100 p-2" style={{ zIndex: 1000, pointerEvents: 'none' }}>
             <div className="alert alert-danger shadow mb-0 py-2 d-flex justify-content-between align-items-center" role="alert" style={{ pointerEvents: 'auto' }}>
                <div className="fw-bold">
                  <span className="spinner-grow spinner-grow-sm me-2 text-danger" role="status" aria-hidden="true"></span>
                  Active Track: Patient #P-10023
                </div>
                <div>Finding nearest EMS...</div>
             </div>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default EmergencyMap;
