import { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const headers = { Authorization: `Bearer ${user?.access}` };

  const [stats, setStats] = useState({
    employees: 0,
    pendingLeaves: 0,
    activeProjects: 0,
    openTickets: 0,
    unpaidInvoices: 0
  });
  const [error, setError] = useState('');

  const loadSummary = async () => {
    try {
      setError('');
      const [empRes, leaveRes, projRes, ticketRes, invRes] = await Promise.all([
        axios.get('http://127.0.0.1:8000/api/hr/employees/', { headers }),
        axios.get('http://127.0.0.1:8000/api/hr/leave-requests/', { headers }),
        axios.get('http://127.0.0.1:8000/api/delivery/projects/', { headers }),
        axios.get('http://127.0.0.1:8000/api/it/tickets/', { headers }),
        axios.get('http://127.0.0.1:8000/api/finance/invoices/', { headers })
      ]);

      setStats({
        employees: (empRes.data || []).length,
        pendingLeaves: (leaveRes.data || []).filter((l) => l.status?.toLowerCase() === 'pending').length,
        activeProjects: (projRes.data || []).filter((p) => p.status?.toLowerCase() === 'active').length,
        openTickets: (ticketRes.data || []).filter((t) => t.status?.toLowerCase() !== 'resolved').length,
        unpaidInvoices: (invRes.data || []).filter((i) => ['unpaid', 'pending'].includes(i.status?.toLowerCase())).length
      });
    } catch {
      setError('Failed to load dashboard summary.');
    }
  };

  useEffect(() => {
    if (user?.access) loadSummary();
  }, []);

  return (
    <div>
      <h2>SD Tech Solutions Dashboard</h2>
      <p>Welcome, <strong>{user?.username}</strong> ({user?.system_role})</p>
      {error && <p className="error-text">{error}</p>}

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Employees</h4>
          <p>{stats.employees}</p>
        </div>

        <div className="stat-card">
          <h4>Pending Leaves</h4>
          <p>{stats.pendingLeaves}</p>
        </div>

        <div className="stat-card">
          <h4>Active Projects</h4>
          <p>{stats.activeProjects}</p>
        </div>

        <div className="stat-card">
          <h4>Open IT Tickets</h4>
          <p>{stats.openTickets}</p>
        </div>

        <div className="stat-card">
          <h4>Unpaid Invoices</h4>
          <p>{stats.unpaidInvoices}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;