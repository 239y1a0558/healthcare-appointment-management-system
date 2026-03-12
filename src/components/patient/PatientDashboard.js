import React from 'react';
import '../../App.css';
import BookAppointment from './BookAppointment';
import ViewMedicalRecords from './ViewMedicalRecords';

const PatientDashboard = ({ userName, appointments, setAppointments, medicalRecords }) => {
  return (
    <main className="app-main">
      <div className="dashboard-container">
        <div className="card">
          <h2 className="card-title">Patient Dashboard</h2>
          <p>Welcome, {userName}. From here you can book appointments and view your records.</p>
        </div>

        <div className="grid-2">
          <BookAppointment
            appointments={appointments}
            setAppointments={setAppointments}
            patientName={userName}
          />
          <ViewMedicalRecords
            medicalRecords={medicalRecords}
            patientName={userName}
          />
        </div>
      </div>
    </main>
  );
};

export default PatientDashboard;