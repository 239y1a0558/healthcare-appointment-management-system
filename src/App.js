import React, { useState } from 'react';
import './App.css';

import Home from './components/Home';
import PatientDashboard from './components/patient/PatientDashboard';
import DoctorDashboard from './components/doctor/DoctorDashboard';
import ReceptionistDashboard from './components/receptionist/ReceptionistDashboard';

function App() {
  const [role, setRole] = useState(null);      // 'patient' | 'doctor' | 'receptionist'
  const [userName, setUserName] = useState('');
  const [appointments, setAppointments] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);

  const handleAuthenticated = (selectedRole, name) => {
    setRole(selectedRole);
    setUserName(name);
  };

  const handleLogout = () => {
    setRole(null);
    setUserName('');
  };

  const showHeader = role !== null;

  return (
    <div className="app-container">
      {/* Top nav/header only after login */}
      {showHeader && (
        <header className="app-header">
          <div className="logo-area">
            <span className="logo-mark">+</span>
            <span className="logo-text">CareConnect</span>
          </div>

          <div className="header-right">
            <span className="welcome-text">
              Logged in as <strong>{userName}</strong> ({role})
            </span>
            <button className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>
      )}

      {/* Home (complex landing) when not logged in */}
      {!role && (
        <Home onAuthenticated={handleAuthenticated} />
      )}

      {/* Dashboards after login */}
      {role === 'patient' && (
        <PatientDashboard
          userName={userName}
          appointments={appointments}
          setAppointments={setAppointments}
          medicalRecords={medicalRecords}
        />
      )}

      {role === 'doctor' && (
        <DoctorDashboard
          userName={userName}
          appointments={appointments}
          setAppointments={setAppointments}
          medicalRecords={medicalRecords}
          setMedicalRecords={setMedicalRecords}
        />
      )}

      {role === 'receptionist' && (
        <ReceptionistDashboard
          userName={userName}
          appointments={appointments}
          setAppointments={setAppointments}
        />
      )}

      <footer className="app-footer">
        <p>© {new Date().getFullYear()} CareConnect Health Suite</p>
      </footer>
    </div>
  );
}

export default App;