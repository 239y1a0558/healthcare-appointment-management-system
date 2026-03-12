// src/components/AuthenticateCard.js
import React, { useState } from 'react';
import '../App.css';

const AuthenticateCard = ({ onAuthenticated }) => {
  const [role, setRole] = useState('patient');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    setError('');
    onAuthenticated(role, name.trim());
  };

  return (
    <div className="login-card">
      <h2 className="login-title">Sign in to your role</h2>
      <p className="login-subtitle">
        Choose whether you are a Patient, Doctor, or Receptionist to continue
        to your dedicated workspace.
      </p>

      <div className="login-role-row">
        <button
          type="button"
          className={`role-pill ${role === 'patient' ? 'active' : ''}`}
          onClick={() => setRole('patient')}
        >
          Patient
        </button>
        <button
          type="button"
          className={`role-pill ${role === 'doctor' ? 'active' : ''}`}
          onClick={() => setRole('doctor')}
        >
          Doctor
        </button>
        <button
          type="button"
          className={`role-pill ${role === 'receptionist' ? 'active' : ''}`}
          onClick={() => setRole('receptionist')}
        >
          Receptionist
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Your Name</label>
          <input
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        {error && (
          <p style={{ color: '#d14343', fontSize: '0.78rem', marginBottom: 8 }}>
            {error}
          </p>
        )}

        <button type="submit" className="btn" style={{ width: '100%', marginTop: 4 }}>
          Continue
        </button>
      </form>

      <p className="login-footer-note">
        You will be navigated to separate dashboards after signing in.
      </p>
    </div>
  );
};

export default AuthenticateCard;