import React, { useState } from 'react';

const AddMedicalNotes = ({
  doctorName,
  appointments,
  setAppointments,
  medicalRecords,
  setMedicalRecords,
}) => {
  const [selectedAppointmentId, setSelectedAppointmentId] = useState('');
  const [notes, setNotes] = useState('');

  const doctorAppointments = appointments.filter(
    a => a.doctor === doctorName
  );

  const handleSubmit = e => {
    e.preventDefault();
    if (!selectedAppointmentId || !notes.trim()) return;

    const appointment = appointments.find(
      a => String(a.id) === String(selectedAppointmentId)
    );
    if (!appointment) return;

    const record = {
      id: Date.now(),
      patientName: appointment.patientName,
      doctor: doctorName,
      date: appointment.date,
      notes: notes.trim(),
    };

    setMedicalRecords([...medicalRecords, record]);

    const updatedAppointments = appointments.map(a =>
      a.id === appointment.id ? { ...a, status: 'Completed' } : a
    );
    setAppointments(updatedAppointments);

    setSelectedAppointmentId('');
    setNotes('');
    alert('Medical notes saved and record created.');
  };

  return (
    <div className="card">
      <h3 className="card-title">Add Medical Notes</h3>
      {doctorAppointments.length === 0 ? (
        <p>No appointments assigned to you yet.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Appointment</label>
            <select
              value={selectedAppointmentId}
              onChange={e => setSelectedAppointmentId(e.target.value)}
            >
              <option value="">-- Choose appointment --</option>
              {doctorAppointments.map(a => (
                <option key={a.id} value={a.id}>
                  {a.date} {a.time} - {a.patientName} ({a.reason || 'General'})
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Medical Notes</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Diagnosis, prescription, etc."
            />
          </div>
          <button type="submit" className="btn">
            Save Notes
          </button>
        </form>
      )}
    </div>
  );
};

export default AddMedicalNotes;