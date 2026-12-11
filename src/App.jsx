import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Checkout from './Checkout';

function App() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ patientName: '', doctorName: '', date: '', issue: '' });

  // Data fetch karna
  const fetchAppointments = async () => {
    const res = await axios.get('https://vercel-front1-rouge.vercel.app/api/appointments');
    setAppointments(res.data);
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

const API_URL = 'https://vercel-front1-rouge.vercel.app/api/appointments';
  // Form submit karna
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('https://vercel-front1-rouge.vercel.app/api/appointments', form);
    setForm({ patientName: '', doctorName: '', date: '', issue: '' });
    fetchAppointments();
  };

  // Delete karna
  const handleDelete = async (id) => {
    await axios.delete(`https://vercel-front1-rouge.vercel.app/api/appointments/${id}`);
    fetchAppointments();
  };
  // 1. handleDelete ke niche yeh function add karein:
const toggleStatus = async (item) => {
  const newStatus = item.status === 'Completed' ? 'Confirmed' : 'Completed';
  await axios.put(`${API_URL}/${item._id}`, { status: newStatus });
  fetchAppointments();
};

  return (
    <div style={{ maxWidth: '650px', margin: '30px auto', fontFamily: 'sans-serif' }}>
      <h2>🏥 Mini Hospital Management</h2>

      {/* Appointment Form */}
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', marginBottom: '30px' }}>
        <input
          placeholder="Patient Name"
          value={form.patientName}
          onChange={(e) => setForm({ ...form, patientName: e.target.value })}
          required
        />
        <input
          placeholder="Doctor Name (e.g. Dr. Sharma)"
          value={form.doctorName}
          onChange={(e) => setForm({ ...form, doctorName: e.target.value })}
          required
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
        />
        <input
          placeholder="Health Issue / Symptoms"
          value={form.issue}
          onChange={(e) => setForm({ ...form, issue: e.target.value })}
          required
        />
        <button type="submit" style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Book Appointment
        </button>
      </form>

      {/* Appointments List */}
      <h3>Scheduled Appointments ({appointments.length})</h3>
      {appointments.map((item) => (
        <div key={item._id} style={{ border: '1px solid #ddd', padding: '12px', marginBottom: '10px', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong>{item.patientName}</strong> — <span>{item.doctorName}</span>
            <p style={{ margin: '4px 0', fontSize: '14px', color: '#555' }}>
              Date: {item.date} | Issue: {item.issue}
            </p>
          </div><div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
  {/* Status Toggle Button */}
  <button
    onClick={() => toggleStatus(item)}
    style={{
      background: item.status === 'Completed' ? '#dcfce7' : '#e0f2fe',
      color: item.status === 'Completed' ? '#166534' : '#0369a1',
      border: 'none',
      padding: '6px 10px',
      borderRadius: '6px',
      fontWeight: 'bold',
      cursor: 'pointer',
      fontSize: '12px'
    }}
  >
    {item.status || 'Confirmed'}
  </button>

  {/* Delete Button */}
 
</div>
          <button onClick={() => handleDelete(item._id)} style={{ background: '#dc3545', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer' }}>
            Delete
          </button>

          <div>
          <Checkout/>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
