import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

// Consistent layout with Navbar, responsive Sidebar, and page Outlet
function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div>
      {/* Top Navbar */}
      <header className="navbar">
        <div className="navbar-brand">Complaint Management</div>

        <nav className="navbar-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/add-complaint">Add Complaint</NavLink>
          <NavLink to="/complaints">All Complaints</NavLink>
          <NavLink to="/users">Users</NavLink>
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
            <NavLink to="/add-complaint" onClick={closeSidebar}>
              Add Complaint
            </NavLink>
            <NavLink to="/complaints" onClick={closeSidebar}>
              All Complaints
            </NavLink>
            <NavLink to="/users" onClick={closeSidebar}>
              Users
            </NavLink>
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
