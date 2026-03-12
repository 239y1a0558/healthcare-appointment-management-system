import React, { useState } from 'react';

const BookAppointment = ({ appointments, setAppointments, patientName }) => {
  const [form, setForm] = useState({
    doctor: '',
    date: '',
    time: '',
    reason: '',
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const { doctor, date, time, reason } = form;
    if (!doctor || !date || !time) return;

    const newAppointment = {
      id: Date.now(),
      patientName,
      doctor,
      date,
      time,
      reason,
      status: 'Scheduled',
    };

    setAppointments([...appointments, newAppointment]);
    setForm({ doctor: '', date: '', time: '', reason: '' });
    alert('Appointment booked successfully!');
  };

  return (
    <div className="card">
      <h3 className="card-title">Book Appointment</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Doctor</label>
          <input
            type="text"
            name="doctor"
            value={form.doctor}
            onChange={handleChange}
            placeholder="Dr. John Doe"
          />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Time</label>
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Reason</label>
          <textarea
            name="reason"
            value={form.reason}
            onChange={handleChange}
            placeholder="Reason for visit"
          />
        </div>
        <button type="submit" className="btn">
          Book Appointment
        </button>
      </form>
    </div>
  );
};

export default BookAppointment;