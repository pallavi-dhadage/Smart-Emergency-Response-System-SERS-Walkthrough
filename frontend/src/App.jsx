import React from 'react';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="App bg-light min-vh-100">
      <nav className="navbar navbar-dark bg-danger shadow-sm">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Smart Emergency Response System</span>
        </div>
      </nav>
      <div className="container-fluid py-4">
        <Dashboard />
      </div>
    </div>
  );
}

export default App;
