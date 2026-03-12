import React, { useState } from 'react';

const RescheduleAppointment = ({ appointments, setAppointments }) => {
  const [selectedId, setSelectedId] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!selectedId || !newDate || !newTime) return;

    const updated = appointments.map(a =>
      String(a.id) === String(selectedId)
        ? { ...a, date: newDate, time: newTime, status: 'Rescheduled' }
        : a
    );
    setAppointments(updated);
    setSelectedId('');
    setNewDate('');
    setNewTime('');
    alert('Appointment rescheduled successfully!');
  };

  return (
    <div className="card">
      <h3 className="card-title">Reschedule Appointment</h3>
      {appointments.length === 0 ? (
        <p>No appointments to reschedule.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Appointment</label>
            <select
              value={selectedId}
              onChange={e => setSelectedId(e.target.value)}
            >
              <option value="">-- Choose appointment --</option>
              {appointments.map(a => (
                <option key={a.id} value={a.id}>
                  {a.patientName} with {a.doctor} on {a.date} {a.time}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>New Date</label>
            <input
              type="date"
              value={newDate}
              onChange={e => setNewDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>New Time</label>
            <input
              type="time"
              value={newTime}
              onChange={e => setNewTime(e.target.value)}
            />
          </div>
          <button type="submit" className="btn">
            Reschedule
          </button>
        </form>
      )}
    </div>
  );
};

export default RescheduleAppointment;