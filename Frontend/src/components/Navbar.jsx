import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    user = null;
  }

  if (!user) return null;

  const role = user?.system_role;

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo-badge">SD</span>
          <span>SD Tech Solutions</span>
        </Link>

        <div className="navbar-links">
        <Link to="/">Dashboard</Link>

        {(role === 'Admin' || role === 'HR' || role === 'Employee') && (
          <Link to="/hr">HR & Leaves</Link>
        )}

        {(role === 'Admin' || role === 'Employee') && (
          <Link to="/projects">Projects</Link>
        )}

        {(role === 'Admin' || role === 'HR' || role === 'Employee') && (
          <Link to="/timesheets">Timesheets</Link>
        )}

        {(role === 'Admin' || role === 'IT' || role === 'Employee') && (
          <Link to="/it-desk">IT Desk</Link>
        )}

        {(role === 'Admin' || role === 'Finance') && (
          <Link to="/finance">Finance</Link>
        )}

          <span className="navbar-user">{user.username} ({role})</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;