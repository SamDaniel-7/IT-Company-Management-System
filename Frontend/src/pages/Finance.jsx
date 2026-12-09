import { useState, useEffect } from 'react';
import axios from 'axios';

const Finance = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const headers = { Authorization: `Bearer ${user?.access}` };
  const isFinance = user?.system_role === 'Admin' || user?.system_role === 'Finance';

  const [invoices, setInvoices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');

  const [invForm, setInvForm] = useState({
    project: '',
    amount: '',
    due_date: '',
    status: 'Unpaid'
  });

  const loadData = async () => {
    try {
      setError('');
      const invRes = await axios.get('http://127.0.0.1:8000/api/finance/invoices/', { headers });
      const projRes = await axios.get('http://127.0.0.1:8000/api/delivery/projects/', { headers });
      setInvoices(invRes.data || []);
      setProjects(projRes.data || []);
    } catch {
      setError('Failed to load finance data.');
    }
  };

  useEffect(() => {
    if (user?.access) loadData();
  }, []);

  const handleAddInvoice = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const nextNumber = `INV-2026-0${invoices.length + 1}`;
      await axios.post(
        'http://127.0.0.1:8000/api/finance/invoices/',
        { ...invForm, invoice_number: nextNumber },
        { headers }
      );
      setInvForm({ project: '', amount: '', due_date: '', status: 'Unpaid' });
      loadData();
    } catch {
      setError('Failed to create invoice.');
    }
  };

  const handleMarkPaid = async (id) => {
    try {
      setError('');
      await axios.patch(`http://127.0.0.1:8000/api/finance/invoices/${id}/`, { status: 'Paid' }, { headers });
      loadData();
    } catch {
      setError('Failed to mark invoice as paid.');
    }
  };

  return (
    <div>
      <h2>Finance & Client Invoices</h2>
      {error && <p className="error-text">{error}</p>}

      {isFinance && (
        <div className="card">
          <h3>1. Create Client Invoice</h3>
          <form onSubmit={handleAddInvoice}>
            <select value={invForm.project} onChange={(e) => setInvForm({ ...invForm, project: e.target.value })} required >
              <option value="">Select Project</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <input type="number" placeholder="Amount (₹)" value={invForm.amount} onChange={(e) => setInvForm({ ...invForm, amount: e.target.value })} required />
            <input type="date" value={invForm.due_date} onChange={(e) => setInvForm({ ...invForm, due_date: e.target.value })} required />
            <button type="submit">Create Invoice</button>
          </form>
        </div>
      )}

      <div className="card">
        <h3>Client Invoices ({invoices.length})</h3>
        <div className="table-wrap">
          <table>
          <thead>
            <tr>
              <th>Invoice Number</th>
              <th>Client Name</th>
              <th>Project</th>
              <th>Amount</th>
              <th>Due Date</th>
              <th>Status</th>
              {isFinance && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {invoices.length === 0 ? (
              <tr>
                <td colSpan={isFinance ? 7 : 6} className="empty-text">No invoices found.</td>
              </tr>
            ) : (
              invoices.map((inv) => (
                <tr key={inv.id}>
                  <td>{inv.invoice_number || `INV-2026-0${inv.id}`}</td>
                  <td>{inv.client_name}</td>
                  <td>{inv.project_name || inv.project}</td>
                  <td>₹{inv.amount}</td>
                  <td>{inv.due_date}</td>
                  <td>{inv.status}</td>
                  {isFinance && (
                    <td>
                      {inv.status?.toLowerCase() !== 'paid' && (
                        <button onClick={() => handleMarkPaid(inv.id)}>Mark Paid</button>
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

export default Finance;