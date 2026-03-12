import React from 'react';
import '../../App.css';
import AddMedicalNotes from './AddMedicalNotes';
import DoctorViewMedicalRecords from './DoctorViewMedicalRecords';

const DoctorDashboard = ({
  userName,
  appointments,
  setAppointments,
  medicalRecords,
  setMedicalRecords,
}) => {
  return (
    <main className="app-main">
      <div className="dashboard-container">
        <div className="card">
          <h2 className="card-title">Doctor Dashboard</h2>
          <p>Welcome, Dr. {userName}. View your appointments and add medical notes.</p>
        </div>

        <div className="grid-2">
          <AddMedicalNotes
            doctorName={userName}
            appointments={appointments}
            setAppointments={setAppointments}
            medicalRecords={medicalRecords}
            setMedicalRecords={setMedicalRecords}
          />

          <DoctorViewMedicalRecords medicalRecords={medicalRecords} />
        </div>
      </div>
    </main>
  );
};

export default DoctorDashboard;