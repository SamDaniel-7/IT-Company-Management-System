import { useState, useEffect } from 'react';
import axios from 'axios';

const Projects = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const headers = { Authorization: `Bearer ${user?.access}` };
  const isAdmin = user?.system_role === 'Admin';

  const [clients, setClients] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState('');

  const [clientForm, setClientForm] = useState({
    name: '',
    email: ''
  });
  const [projForm, setProjForm] = useState({
    name: '',
    client: '',
    deadline: '',
    status: 'Active'
  });
  const [taskForm, setTaskForm] = useState({
    project: '',
    title: '',
    assigned_to: '',
    status: 'Todo'
  });

  const loadData = async () => {
    try {
      setError('');
      const clientRes = await axios.get('http://127.0.0.1:8000/api/delivery/clients/', { headers });
      const projRes = await axios.get('http://127.0.0.1:8000/api/delivery/projects/', { headers });
      const taskRes = await axios.get('http://127.0.0.1:8000/api/delivery/tasks/', { headers });
      const empRes = await axios.get('http://127.0.0.1:8000/api/hr/employees/', { headers });

      setClients(clientRes.data || []);
      setProjects(projRes.data || []);
      setEmployees(empRes.data || []);

      if (isAdmin) {
        setTasks(taskRes.data || []);
      } else {
        setTasks((taskRes.data || []).filter((t) => t.assigned_to === user?.emp_id));
      }
    } catch {
      setError('Failed to load project data.');
    }
  };

  useEffect(() => {
    if (user?.access) loadData();
  }, []);

  const handleAddClient = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await axios.post('http://127.0.0.1:8000/api/delivery/clients/', clientForm, { headers });
      setClientForm({ name: '', email: '' });
      loadData();
    } catch {
      setError('Failed to add client.');
    }
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await axios.post('http://127.0.0.1:8000/api/delivery/projects/', projForm, { headers });
      setProjForm({ name: '', client: '', deadline: '', status: 'Active' });
      loadData();
    } catch {
      setError('Failed to create project.');
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await axios.post('http://127.0.0.1:8000/api/delivery/tasks/', taskForm, { headers });
      setTaskForm({ project: '', title: '', assigned_to: '', status: 'Todo' });
      loadData();
    } catch {
      setError('Failed to assign task.');
    }
  };

  const handleMarkDone = async (id) => {
    try {
      setError('');
      await axios.patch(`http://127.0.0.1:8000/api/delivery/tasks/${id}/`, { status: 'Done' }, { headers });
      loadData();
    } catch {
      setError('Failed to mark task as done.');
    }
  };

  return (
    <div>
      <h2>Clients, Projects & Tasks</h2>
      {error && <p className="error-text">{error}</p>}

      {isAdmin && (
        <>
          <div className="card">
            <h3>1. Add Client</h3>
            <form onSubmit={handleAddClient}>
              <input placeholder="Client Name" value={clientForm.name} onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })} required />
              <input type="email" placeholder="Client Email" value={clientForm.email} onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })} required />
              <button type="submit">Add Client</button>
            </form>
          </div>

          <div className="card">
            <h3>2. Create Project</h3>
            <form onSubmit={handleAddProject}>
              <input placeholder="Project Name" value={projForm.name} onChange={(e) => setProjForm({ ...projForm, name: e.target.value })} required />
              <select value={projForm.client} onChange={(e) => setProjForm({ ...projForm, client: e.target.value })} required >
                <option value="">Select Client</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <input type="date" value={projForm.deadline} onChange={(e) => setProjForm({ ...projForm, deadline: e.target.value })} required />
              <button type="submit">Create Project</button>
            </form>
          </div>

          <div className="card">
            <h3>3. Assign Task</h3>
            <form onSubmit={handleAddTask}>
              <select value={taskForm.project} onChange={(e) => setTaskForm({ ...taskForm, project: e.target.value })} required >
                <option value="">Select Project</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <input placeholder="Task Title" value={taskForm.title} onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} required />
              <select value={taskForm.assigned_to} onChange={(e) => setTaskForm({ ...taskForm, assigned_to: e.target.value })} required >
                <option value="">Assign Employee</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>{emp.name}</option>
                ))}
              </select>
              <button type="submit">Assign Task</button>
            </form>
          </div>
        </>
      )}

      <div className="card">
        <h3>Active Projects ({projects.length})</h3>
        <div className="table-wrap">
          <table>
          <thead>
            <tr>
              <th>Project Name</th>
              <th>Client</th>
              <th>Deadline</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {projects.length === 0 ? (
              <tr>
                <td colSpan={4} className="empty-text">No projects found.</td>
              </tr>
            ) : (
              projects.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.client_name}</td>
                  <td>{p.deadline}</td>
                  <td>{p.status}</td>
                </tr>
              ))
            )}
          </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h3>{isAdmin ? 'All Tasks' : 'My Assigned Tasks'} ({tasks.length})</h3>
        <div className="table-wrap">
          <table>
          <thead>
            <tr>
              <th>Project</th>
              <th>Task Title</th>
              <th>Assigned To</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan={5} className="empty-text">No tasks found.</td>
              </tr>
            ) : (
              tasks.map((t) => (
                <tr key={t.id}>
                  <td>{t.project_name}</td>
                  <td>{t.title}</td>
                  <td>{t.assigned_name || 'Unassigned'}</td>
                  <td>{t.status}</td>
                  <td>
                    {t.status?.toLowerCase() !== 'done' && (
                      <button onClick={() => handleMarkDone(t.id)}>Mark Done</button>
                    )}
                  </td>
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

export default Projects;