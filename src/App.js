import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import TechnicianDashboard from "./pages/TechnicianDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./components/Navbar.css"; // Navbar CSS

function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const role = localStorage.getItem("role");
    const name = localStorage.getItem("name");
    const id = localStorage.getItem("id");
    if (role && name && id) setUser({ id, name, role });
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="logo">CoolAir AC Repair</Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          {user?.role === "customer" && <Link to="/booking">Booking</Link>}
          {user?.role === "technician" && <Link to="/technician">Technician</Link>}
          {user?.role === "admin" && <Link to="/admin">Admin</Link>}
        </div>

        <div className="nav-auth">
          {!user ? (
            <>
              <Link to="/login" className="btn">Login</Link>
              <Link to="/register" className="btn">Sign Up</Link>
            </>
          ) : (
            <>
              <span className="user">Hello, {user.name}</span>
              <button onClick={handleLogout} className="btn">Logout</button>
            </>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={user?.role === "customer" ? <Booking /> : <Home />} />
        <Route path="/technician" element={user?.role === "technician" ? <TechnicianDashboard /> : <Home />} />
        <Route path="/admin" element={user?.role === "admin" ? <AdminDashboard /> : <Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
      </Routes>
    </Router>
  );
}

export default App;
