import React from 'react';
import PatientVitals from './PatientVitals';
import AlertPanel from './AlertPanel';
import EmergencyMap from './EmergencyMap';
import { useWebSocket } from '../hooks/useWebSocket';

const Dashboard = () => {
  const { vitals, alerts, dispatchEmergency, clearAlerts } = useWebSocket();

  return (
    <div className="row g-4">
      <div className="col-lg-4">
        <PatientVitals vitals={vitals} />
        <div className="mt-4">
          <AlertPanel 
            alerts={alerts} 
            dispatchEmergency={dispatchEmergency} 
            clearAlerts={clearAlerts}
          />
        </div>
      </div>
      <div className="col-lg-8">
        <EmergencyMap vitals={vitals} alerts={alerts} />
      </div>
    </div>
  );
};

export default Dashboard;
