import { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';

const BACKEND_URL = 'http://localhost:5000';

export function useWebSocket() {
  const [vitals, setVitals] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const socketRef = useRef(null);

  useEffect(() => {
    // Connect to the Flask Socket.IO server
    socketRef.current = io(BACKEND_URL);

    socketRef.current.on('connect', () => {
      console.log('Connected to SERS backend');
    });

    socketRef.current.on('vitals_stream', (data) => {
      setVitals(data);
    });

    socketRef.current.on('anomaly_detected', (data) => {
      setAlerts(prev => [data, ...prev]);
    });

    socketRef.current.on('emergency_alert', (data) => {
       // From dispatch
       setAlerts(prev => [data, ...prev]);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  const dispatchEmergency = async (payload) => {
    try {
      await fetch(`${BACKEND_URL}/api/emergency/dispatch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.error("Failed to dispatch emergency", e);
    }
  };

  const clearAlerts = () => setAlerts([]);

  return { vitals, alerts, dispatchEmergency, clearAlerts };
}
