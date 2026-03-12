import React from 'react';

const DoctorViewMedicalRecords = ({ medicalRecords }) => {
  return (
    <div className="card">
      <h3 className="card-title">View Medical Records</h3>
      {medicalRecords.length === 0 ? (
        <p>No records available.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Doctor</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {medicalRecords.map(rec => (
              <tr key={rec.id}>
                <td>{rec.patientName}</td>
                <td>{rec.date}</td>
                <td>{rec.doctor}</td>
                <td>{rec.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DoctorViewMedicalRecords;