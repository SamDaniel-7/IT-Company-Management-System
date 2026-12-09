import { useState, useEffect } from 'react';
import axios from 'axios';

const ITDesk = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const headers = { Authorization: `Bearer ${user?.access}` };
  const isIT = user?.system_role === 'Admin' || user?.system_role === 'IT';

  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    ticket_number: '',
    raised_by: user?.emp_id || '',
    title: '',
    priority: 'Medium',
    sla_deadline: ''
  });

  const loadData = async () => {
    try {
      setError('');
      const res = await axios.get('http://127.0.0.1:8000/api/it/tickets/', { headers });

      if (isIT) {
        setTickets(res.data || []);
      } else {
        setTickets((res.data || []).filter((t) => t.raised_by === user?.emp_id));
      }
    } catch {
      setError('Failed to load IT tickets.');
    }
  };

  useEffect(() => {
    if (user?.access) loadData();
  }, []);

  const handleRaiseTicket = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await axios.post('http://127.0.0.1:8000/api/it/tickets/', form, { headers });
      setForm({
        ticket_number: '',
        raised_by: user?.emp_id || '',
        title: '',
        priority: 'Medium',
        sla_deadline: ''
      });
      loadData();
    } catch {
      setError('Failed to submit IT ticket.');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      setError('');
      await axios.patch(`http://127.0.0.1:8000/api/it/tickets/${id}/`, { status: newStatus }, { headers });
      loadData();
    } catch {
      setError('Failed to update ticket status.');
    }
  };

  return (
    <div>
      <h2>Internal IT Help Desk</h2>
      {error && <p className="error-text">{error}</p>}

      {user?.emp_id && (
        <div className="card">
          <h3>1. Raise IT Support Ticket</h3>
          <form onSubmit={handleRaiseTicket}>
            <input placeholder="Describe your issue (e.g. Wi-Fi not connecting)" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <input type="date" value={form.sla_deadline} onChange={(e) => setForm({ ...form, sla_deadline: e.target.value })} required />
            <button type="submit">Submit Ticket</button>
          </form>
        </div>
      )}

      <div className="card">
        <h3>{isIT ? 'All IT Tickets' : 'My IT Tickets'} ({tickets.length})</h3>
        <div className="table-wrap">
          <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Issue</th>
              <th>Priority</th>
              <th>SLA Deadline</th>
              <th>Status</th>
              {isIT && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {tickets.length === 0 ? (
              <tr>
                <td colSpan={isIT ? 6 : 5} className="empty-text">No IT tickets found.</td>
              </tr>
            ) : (
              tickets.map((t) => (
                <tr key={t.id}>
                  <td>{t.raised_by_name || t.raised_by}</td>
                  <td>{t.title}</td>
                  <td>{t.priority}</td>
                  <td>{t.sla_deadline}</td>
                  <td>{t.status}</td>
                  {isIT && (
                    <td>
                      {t.status?.toLowerCase() !== 'resolved' && (
                        <div className="btn-group">
                          <button onClick={() => handleStatusChange(t.id, 'In Progress')}>In Progress</button>
                          <button onClick={() => handleStatusChange(t.id, 'Resolved')}>Resolve</button>
                        </div>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
};

export default ITDesk;