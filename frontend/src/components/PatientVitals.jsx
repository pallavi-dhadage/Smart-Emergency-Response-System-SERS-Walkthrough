import React from 'react';
import { Card } from 'react-bootstrap';

const PatientVitals = ({ vitals }) => {
  if (!vitals) {
    return (
      <Card className="shadow-sm border-0">
        <Card.Body>
          <Card.Title className="text-muted">Live Vitals Tracker</Card.Title>
          <div className="text-center py-4 text-secondary">
            Waiting for device connection...
          </div>
        </Card.Body>
      </Card>
    );
  }

  const { heart_rate, spo2, motion } = vitals;
  const isHeartRateHigh = heart_rate > 120;
  const isSpO2Low = spo2 < 92;

  return (
    <Card className="shadow-sm border-0">
      <Card.Body>
        <Card.Title className="mb-4">
          Patient Vitals <span className="badge bg-success float-end">Live</span>
        </Card.Title>
        <div className="mb-3">
          <h6 className="text-muted mb-1">Heart Rate</h6>
          <h2 className={isHeartRateHigh ? 'text-danger' : 'text-primary'}>
            {heart_rate} <small className="text-muted fs-6">bpm</small>
          </h2>
        </div>
        <div className="mb-3">
          <h6 className="text-muted mb-1">SpO2</h6>
          <h2 className={isSpO2Low ? 'text-danger' : 'text-info'}>
            {spo2} <small className="text-muted fs-6">%</small>
          </h2>
        </div>
        <div>
          <h6 className="text-muted mb-1">Activity Context</h6>
          <p className="fs-5 text-dark text-capitalize">{motion}</p>
        </div>
      </Card.Body>
    </Card>
  );
};

export default PatientVitals;
