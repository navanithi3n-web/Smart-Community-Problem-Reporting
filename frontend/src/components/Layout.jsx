import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Consistent layout with Navbar, responsive Sidebar, and page Outlet
function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const closeSidebar = () => setSidebarOpen(false);

  const handleLogout = async () => {
    await logout();
    closeSidebar();
    navigate("/login");
  };

  const canAddComplaint = !user || user.role === "User" || user.role === "Admin";
  const isAdmin = user?.role === "Admin";

  return (
    <div>
      {/* Top Navbar */}
      <header className="navbar">
        <div className="navbar-brand">Complaint Management</div>

        <nav className="navbar-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          {canAddComplaint && <NavLink to="/add-complaint">Add Complaint</NavLink>}
          <NavLink to="/complaints">All Complaints</NavLink>
          {isAdmin && <NavLink to="/users">Users</NavLink>}
          <NavLink to="/ai">AI Assistance</NavLink>

          {!user ? (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          ) : (
            <div className="navbar-auth">
              <span className="navbar-user">
                Hi, {user.name} ({user.role})
              </span>
              <button type="button" className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setSidebarOpen((prev) => !prev)}
        >
          {sidebarOpen ? "Close Menu" : "Menu"}
        </button>
      </header>

      {/* Sidebar + Page Content */}
      <div className="layout-body">
        <aside className={`sidebar ${sidebarOpen ? "" : "collapsed"}`}>
          <nav className="sidebar-nav">
            <NavLink to="/" end onClick={closeSidebar}>
              Home / Dashboard
            </NavLink>
            {canAddComplaint && (
              <NavLink to="/add-complaint" onClick={closeSidebar}>
                Add Complaint
              </NavLink>
            )}
            <NavLink to="/complaints" onClick={closeSidebar}>
              All Complaints
            </NavLink>
            {isAdmin && (
              <NavLink to="/users" onClick={closeSidebar}>
                Users
              </NavLink>
            )}
            <NavLink to="/ai" onClick={closeSidebar}>
              AI Assistance
            </NavLink>

            {!user ? (
              <>
                <NavLink to="/login" onClick={closeSidebar}>
                  Login
                </NavLink>
                <NavLink to="/register" onClick={closeSidebar}>
                  Register
                </NavLink>
              </>
            ) : (
              <button
                type="button"
                className="sidebar-logout-btn"
                onClick={handleLogout}
              >
                Logout ({user.name})
              </button>
            )}
          </nav>
        </aside>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
