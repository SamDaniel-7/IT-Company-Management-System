import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import HR from "./pages/HR";
import Projects from "./pages/Projects";
import Timesheets from "./pages/Timesheets";
import ITDesk from "./pages/ITDesk";
import Finance from "./pages/Finance";
import Login from "./pages/Login";

function App() {
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    user = null;
  }

  const allow = (roles, page) => {
    if (!user) return <Navigate to="/login" />;
    if (!roles.includes(user.system_role)) return <Navigate to="/" />;
    return page;
  };

    return(
      <BrowserRouter>
        <Navbar/>
        <div className="app-container">
          <Routes>
            <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
            <Route path="/" element={allow(['Admin', 'HR', 'IT', 'Finance', 'Employee'], <Dashboard />)} />
            <Route path="/hr" element={allow(['Admin', 'HR', 'Employee'], <HR />)} />
            <Route path="/projects" element={allow(['Admin', 'Employee'], <Projects />)} />
            <Route path="/timesheets" element={allow(['Admin', 'HR', 'Employee'], <Timesheets />)} />
            <Route path="/it-desk" element={allow(['Admin', 'IT', 'Employee'], <ITDesk />)} />
            <Route path="/finance" element={allow(['Admin', 'Finance'], <Finance />)} />
          </Routes>

        </div>
      </BrowserRouter>
    );
}
export default App;