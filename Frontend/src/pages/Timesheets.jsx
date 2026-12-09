import { useState, useEffect } from 'react';
import axios from 'axios';

const Timesheets = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const headers = { Authorization: `Bearer ${user?.access}` };
  const isManager = user?.system_role === 'Admin' || user?.system_role === 'HR' || user?.system_role === 'Finance';

  const [timesheets, setTimesheets] = useState([]);
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    employee: user?.emp_id || '',
    project: '',
    date: '',
    hours_logged: ''
  });

  const loadData = async () => {
    try {
      setError('');
      const tsRes = await axios.get('http://127.0.0.1:8000/api/delivery/timesheets/', { headers });
      const projRes = await axios.get('http://127.0.0.1:8000/api/delivery/projects/', { headers });

      setProjects(projRes.data || []);

      if (isManager) {
        setTimesheets(tsRes.data || []);
      } else {
        setTimesheets((tsRes.data || []).filter((item) => item.employee === user?.emp_id));
      }
    } catch {
      setError('Failed to load timesheets.');
    }
  };

  useEffect(() => {
    if (user?.access) loadData();
  }, []);

  const handleLogHours = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await axios.post('http://127.0.0.1:8000/api/delivery/timesheets/', form, { headers });
      setForm({
        employee: user?.emp_id || '',
        project: '',
        date: '',
        hours_logged: ''
      });
      loadData();
    } catch {
      setError('Failed to submit work hours.');
    }
  };

  return (
    <div>
      <h2>Timesheets</h2>
      {error && <p className="error-text">{error}</p>}

      {user?.emp_id && (
        <div className="card">
          <h3>1. Log Work Hours</h3>
          <form onSubmit={handleLogHours}>
            <select value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} required >
              <option value="">Select Project</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
            <input type="number" step="0.5" placeholder="Hours Worked (e.g. 8)" value={form.hours_logged} onChange={(e) => setForm({ ...form, hours_logged: e.target.value })} required />
            <button type="submit">Submit Hours</button>
          </form>
        </div>
      )}

      <div className="card">
        <h3>{isManager ? 'All Timesheets' : 'My Timesheets'} ({timesheets.length})</h3>
        <div className="table-wrap">
          <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Project</th>
              <th>Date</th>
              <th>Hours Worked</th>
            </tr>
          </thead>
          <tbody>
            {timesheets.length === 0 ? (
              <tr>
                <td colSpan={4} className="empty-text">No timesheets found.</td>
              </tr>
            ) : (
              timesheets.map((t) => (
                <tr key={t.id}>
                  <td>{t.employee_name || t.employee}</td>
                  <td>{t.project_name || t.project}</td>
                  <td>{t.date}</td>
                  <td>{t.hours_logged}</td>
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

export default Timesheets;