import React from 'react';

const ViewMedicalRecords = ({ medicalRecords, patientName }) => {
  const records = medicalRecords.filter(
    record => record.patientName === patientName
  );

  return (
    <div className="card">
      <h3 className="card-title">View Medical Records</h3>
      {records.length === 0 ? (
        <p>No records available yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Doctor</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {records.map(rec => (
              <tr key={rec.id}>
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

export default ViewMedicalRecords;