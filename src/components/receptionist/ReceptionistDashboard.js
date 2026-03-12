import React from 'react';
import '../../App.css';
import ViewAllAppointments from './ViewAllAppointments';
import RescheduleAppointment from './RescheduleAppointment';

const ReceptionistDashboard = ({ userName, appointments, setAppointments }) => {
  return (
    <main className="app-main">
      <div className="dashboard-container">
        <div className="card">
          <h2 className="card-title">Receptionist Dashboard</h2>
          <p>Welcome, {userName}. View and manage all appointments.</p>
        </div>

        <div className="grid-2">
          <ViewAllAppointments appointments={appointments} />
          <RescheduleAppointment
            appointments={appointments}
            setAppointments={setAppointments}
          />
        </div>
      </div>
    </main>
  );
};

export default ReceptionistDashboard;