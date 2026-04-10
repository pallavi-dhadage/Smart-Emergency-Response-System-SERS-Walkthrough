import React from 'react';
import { Card, Button, Alert } from 'react-bootstrap';

const AlertPanel = ({ alerts, dispatchEmergency, clearAlerts }) => {
  // We'll show the most recent alert
  const activeAlert = alerts.length > 0 ? alerts[0] : null;

  return (
    <Card className="shadow-sm border-danger">
      <Card.Body>
        <Card.Title className="text-danger d-flex justify-content-between align-items-center mb-3">
          <span><i className="bi bi-exclamation-triangle-fill me-2"></i> Emergency Alerts</span>
          {alerts.length > 0 && <span className="badge bg-danger rounded-pill">{alerts.length}</span>}
        </Card.Title>
        
        {!activeAlert ? (
          <div className="text-center text-success py-3">
            <p className="mb-0 fw-bold">All Clear</p>
            <small>No active emergencies detected.</small>
          </div>
        ) : (
          <div>
            <Alert variant="danger" className="mb-3">
              <h6 className="alert-heading fw-bold mb-1">
                {activeAlert.status === 'dispatched' ? 'Dispatch Confirmed' : 'Action Required'}
              </h6>
              <p className="mb-0 small">
                {activeAlert.message || activeAlert.type || 'Potential medical event detected'}
              </p>
            </Alert>
            
            <div className="d-grid gap-2">
              {activeAlert.status !== 'dispatched' && (
                <Button 
                  variant="danger" 
                  size="lg" 
                  className="fw-bold shadow-sm"
                  onClick={() => dispatchEmergency({
                    type: 'auto_detected',
                    vitals: activeAlert.vitals,
                    location: activeAlert.vitals?.gps
                  })}
                >
                  DISPATCH SQUAD
                </Button>
              )}
              <Button variant="outline-secondary" size="sm" onClick={clearAlerts}>
                Clear Alerts
              </Button>
            </div>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default AlertPanel;
