import { useState, useEffect } from 'react';
import axios from 'axios';

const HR = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const headers = { Authorization: `Bearer ${user?.access}` };
  const isHR = user?.system_role === 'Admin' || user?.system_role === 'HR';

  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [error, setError] = useState('');

  const [deptName, setDeptName] = useState('');
  const [empForm, setEmpForm] = useState({
    emp_code: '',
    name: '',
    department: '',
    role: '',
    system_role: 'Employee',
    username: '',
    password: ''
  });
  const [leaveForm, setLeaveForm] = useState({
    employee: user?.emp_id || '',
    leave_type: 'Casual',
    start_date: '',
    end_date: ''
  });

  const loadData = async () => {
    try {
      setError('');
      const deptRes = await axios.get('http://127.0.0.1:8000/api/hr/departments/', { headers });
      const empRes = await axios.get('http://127.0.0.1:8000/api/hr/employees/', { headers });
      const leaveRes = await axios.get('http://127.0.0.1:8000/api/hr/leave-requests/', { headers });

      setDepartments(deptRes.data || []);
      setEmployees(empRes.data || []);

      if (isHR) {
        setLeaves(leaveRes.data || []);
      } else {
        setLeaves((leaveRes.data || []).filter((item) => item.employee === user?.emp_id));
      }
    } catch {
      setError('Failed to load HR data.');
    }
  };

  useEffect(() => {
    if (user?.access) loadData();
  }, []);

  const handleAddDepartment = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await axios.post('http://127.0.0.1:8000/api/hr/departments/', { name: deptName }, { headers });
      setDeptName('');
      loadData();
    } catch {
      setError('Failed to add department (name may already exist).');
    }
  };

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await axios.post('http://127.0.0.1:8000/api/hr/employees/', empForm, { headers });
      setEmpForm({
        emp_code: '',
        name: '',
        department: '',
        role: '',
        system_role: 'Employee',
        username: '',
        password: ''
      });
      loadData();
    } catch {
      setError('Failed to create employee (employee code or username may already exist).');
    }
  };

  const handleApplyLeave = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await axios.post('http://127.0.0.1:8000/api/hr/leave-requests/', leaveForm, { headers });
      setLeaveForm({
        employee: user?.emp_id || '',
        leave_type: 'Casual',
        start_date: '',
        end_date: ''
      });
      loadData();
    } catch {
      setError('Failed to submit leave request.');
    }
  };

  const handleLeaveStatus = async (id, newStatus) => {
    try {
      setError('');
      await axios.patch(`http://127.0.0.1:8000/api/hr/leave-requests/${id}/`, { status: newStatus }, { headers });
      loadData();
    } catch {
      setError('Failed to update leave status.');
    }
  };

  return (
    <div>
      <h2>HR & Leave Management</h2>
      {error && <p className="error-text">{error}</p>}

      {isHR && (
        <>
          <div className="card">
            <h3>1. Add Department</h3>
            <form onSubmit={handleAddDepartment}>
              <input placeholder="Department Name" value={deptName} onChange={(e) => setDeptName(e.target.value)} required/>
              <button type="submit">Add Department</button>
            </form>
          </div>

          <div className="card">
            <h3>2. Add Employee & Login Account</h3>
            <form onSubmit={handleAddEmployee}>
              <input placeholder="Emp Code (e.g. EMP-102)" value={empForm.emp_code} onChange={(e) => setEmpForm({ ...empForm, emp_code: e.target.value })} required/>
              <input placeholder="Full Name" value={empForm.name} onChange={(e) => setEmpForm({ ...empForm, name: e.target.value })} required/>
              
              <select value={empForm.department} onChange={(e) => setEmpForm({ ...empForm, department: e.target.value })} required>
                <option value="">Select Department</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
              <input placeholder="Designation (e.g. Python Dev)" value={empForm.role} onChange={(e) => setEmpForm({ ...empForm, role: e.target.value })} required />
              <select value={empForm.system_role} onChange={(e) => setEmpForm({ ...empForm, system_role: e.target.value })}>
                <option value="Employee">Employee</option>
                <option value="HR">HR</option>
                <option value="IT">IT</option>
                <option value="Finance">Finance</option>
                <option value="Admin">Admin</option>
              </select>
              
              <input placeholder="Login Username" value={empForm.username} onChange={(e) => setEmpForm({ ...empForm, username: e.target.value })} required />
              <input type="password" placeholder="Login Password" value={empForm.password} onChange={(e) => setEmpForm({ ...empForm, password: e.target.value })} required />
              <button type="submit">Create Employee</button>
            </form>

            <h4>Employee Directory ({employees.length})</h4>
            <div className="table-wrap">
              <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Access Role</th>
                </tr>
              </thead>
              <tbody>
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="empty-text">No employees found.</td>
                  </tr>
                ) : (
                  employees.map((emp) => (
                    <tr key={emp.id}>
                      <td>{emp.emp_code}</td>
                      <td>{emp.name}</td>
                      <td>{emp.department_name}</td>
                      <td>{emp.role}</td>
                      <td>{emp.system_role}</td>
                    </tr>
                  ))
                )}
              </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      <div className="card">
        <h3>3. Apply for Leave</h3>
        <form onSubmit={handleApplyLeave}>
          {isHR && (
            <select value={leaveForm.employee} onChange={(e) => setLeaveForm({ ...leaveForm, employee: e.target.value })} required>
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
          )}
          <select value={leaveForm.leave_type} onChange={(e) => setLeaveForm({ ...leaveForm, leave_type: e.target.value })}>
            <option value="Casual">Casual</option>
            <option value="Sick">Sick</option>
            <option value="Earned">Earned</option>
          </select>
          <input type="date" value={leaveForm.start_date} onChange={(e) => setLeaveForm({ ...leaveForm, start_date: e.target.value })} required />
          <input type="date" value={leaveForm.end_date} onChange={(e) => setLeaveForm({ ...leaveForm, end_date: e.target.value })} required />
          <button type="submit">Submit Leave</button>
        </form>

        <h4>Leave Requests ({leaves.length})</h4>
        <div className="table-wrap">
          <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Leave Type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              {isHR && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {leaves.length === 0 ? (
              <tr>
                <td colSpan={isHR ? 6 : 5} className="empty-text">No leave requests found.</td>
              </tr>
            ) : (
              leaves.map((l) => (
                <tr key={l.id}>
                  <td>{l.employee_name}</td>
                  <td>{l.leave_type}</td>
                  <td>{l.start_date}</td>
                  <td>{l.end_date}</td>
                  <td>{l.status}</td>
                  {isHR && (
                    <td>
                      <div className="btn-group">
                        <button onClick={() => handleLeaveStatus(l.id, 'Approved')}>Approve</button>
                        <button onClick={() => handleLeaveStatus(l.id, 'Rejected')}>Reject</button>
                      </div>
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

export default HR;