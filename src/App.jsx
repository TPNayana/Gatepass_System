// src/App.jsx

import React, { useState } from 'react';
import './App.css'
import GatepassForm from './components/GatepassForm';
import RequestList from './components/RequestList';
import WardenDashboard from './components/WardenDashboard';
import SecurityView from './components/SecurityView';

function App() {
  const [view, setView] = useState('student');

  return (
    <div className="app-container">
      <nav className="main-nav">
        <div className="nav-title">Gatepass System</div>
        <div className="nav-buttons">
          <button onClick={() => setView('student')} className={view === 'student' ? 'active' : ''}>Student</button>
          <button onClick={() => setView('warden')} className={view === 'warden' ? 'active' : ''}>Warden</button>
          <button onClick={() => setView('security')} className={view === 'security' ? 'active' : ''}>Security</button>
        </div>
      </nav>

      <main>
        {view === 'student' && (
          <div>
            <GatepassForm />
            <hr style={{border: 'none', borderTop: '1px solid var(--border-color)', margin: '2rem 0'}} />
            <RequestList />
          </div>
        )}

        {view === 'warden' && <WardenDashboard />}

        {view === 'security' && <SecurityView />}
      </main>
    </div>
  )
}

export default App