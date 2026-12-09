import { Link } from "react-router-dom";

const FEATURES = [
  {
    title: "Instant Issue Reporting",
    description:
      "Log complaints in seconds with categorized types like Road, Water, Electricity, and attach photo evidence.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    title: "Real-Time Live Tracking",
    description:
      "Watch complaint statuses move from Pending to In Progress to Resolved in real time via Socket.IO updates.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: "AI-Powered Assistance",
    description:
      "Get instant smart guidance, draft clearer descriptions, and ask questions with built-in AI support.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a4 4 0 0 1 4 4v2h2a4 4 0 0 1 0 8h-2v2a4 4 0 0 1-8 0v-2H6a4 4 0 0 1 0-8h2V6a4 4 0 0 1 4-4z" />
      </svg>
    ),
  },
  {
    title: "Role-Based Workflows",
    description:
      "Dedicated experiences for Users, Field Workers, and Administrators to keep accountability crystal clear.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const STEPS = [
  {
    step: "01",
    title: "Choose & Sign In",
    description:
      "Select your portal—User, Worker, or Admin—and log in securely to access your personalized workspace.",
  },
  {
    step: "02",
    title: "Submit or Update",
    description:
      "Users file new complaints with details and images, while Workers update progress on assigned tasks.",
  },
  {
    step: "03",
    title: "Track Until Resolved",
    description:
      "Monitor live status changes, review dashboards, and close issues with full transparency.",
  },
];

const PORTALS = [
  {
    role: "User",
    badge: "Citizen / Reporter",
    description:
      "Submit new complaints, upload supporting images, track resolution progress, and consult AI assistance.",
    cta: "Login as User",
  },
  {
    role: "Worker",
    badge: "Field & Resolution Team",
    description:
      "View active complaints, update status from Pending to In Progress or Resolved, and coordinate fixes.",
    cta: "Login as Worker",
  },
  {
    role: "Admin",
    badge: "System Administrator",
    description:
      "Oversee all complaints, manage registered users and roles, and monitor overall resolution metrics.",
    cta: "Login as Admin",
  },
];

function LandingPage() {
  return (
    <div className="landing-page">
      {/* Public Top Navigation */}
      <header className="landing-nav">
        <div className="landing-container landing-nav-inner">
          <Link to="/" className="landing-brand">
            <span className="landing-brand-dot" />
            <span>ResolveHub</span>
          </Link>

          <nav className="landing-nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#portals">Portals</a>
          </nav>

          <div className="landing-nav-actions">
            <Link to="/login" className="btn btn-ghost">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="landing-container landing-hero-grid">
          <div className="landing-hero-content">
            <span className="landing-pill">Smart Complaint Management</span>
            <h1>
              Report, Track, and Resolve Complaints{" "}
              <span className="text-accent">Without the Wait.</span>
            </h1>
            <p className="landing-hero-subtitle">
              A unified platform connecting citizens, field workers, and
              administrators with real-time status updates, image attachments,
              and built-in AI assistance.
            </p>
            <div className="landing-hero-cta">
              <Link to="/login" className="btn btn-primary btn-lg">
                Choose Login Portal
              </Link>
              <Link to="/register" className="btn btn-outline btn-lg">
                Create Free Account
              </Link>
            </div>
            <div className="landing-hero-meta">
              <span>Live Socket.IO Updates</span>
              <span>•</span>
              <span>Role-Based Access</span>
              <span>•</span>
              <span>AI Assistant Built-In</span>
            </div>
          </div>

          {/* Visual Preview Card */}
          <div className="landing-preview-card" aria-hidden="true">
            <div className="preview-header">
              <div className="preview-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="preview-title">Live Complaint Feed</span>
            </div>

            <div className="preview-stats">
              <div className="preview-stat">
                <small>Pending</small>
                <strong>12</strong>
              </div>
              <div className="preview-stat">
                <small>In Progress</small>
                <strong>08</strong>
              </div>
              <div className="preview-stat">
                <small>Resolved</small>
                <strong>45</strong>
              </div>
            </div>

            <div className="preview-list">
              <div className="preview-item">
                <div>
                  <div className="preview-item-title">Streetlight Outage — Sector 4</div>
                  <div className="preview-item-sub">Electricity • Updated 2m ago</div>
                </div>
                <span className="status-badge status-progress">In Progress</span>
              </div>
              <div className="preview-item">
                <div>
                  <div className="preview-item-title">Water Pipeline Leakage</div>
                  <div className="preview-item-sub">Water • Updated 18m ago</div>
                </div>
                <span className="status-badge status-resolved">Resolved</span>
              </div>
              <div className="preview-item">
                <div>
                  <div className="preview-item-title">Main Road Pothole Repair</div>
                  <div className="preview-item-sub">Road • Just now</div>
                </div>
                <span className="status-badge status-pending">Pending</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="landing-section">
        <div className="landing-container">
          <div className="section-heading">
            <span className="section-kicker">Capabilities</span>
            <h2>Everything needed for fast resolution</h2>
            <p>
              Built for clarity from the moment an issue is reported until it is
              marked resolved.
            </p>
          </div>

          <div className="features-grid">
            {FEATURES.map((item) => (
              <div key={item.title} className="feature-card">
                <div className="feature-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="landing-section landing-section-alt">
        <div className="landing-container">
          <div className="section-heading">
            <span className="section-kicker">Workflow</span>
            <h2>How it works in three simple steps</h2>
          </div>

          <div className="steps-grid">
            {STEPS.map((s) => (
              <div key={s.step} className="step-card">
                <span className="step-number">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Choose Your Login Portal */}
      <section id="portals" className="landing-section">
        <div className="landing-container">
          <div className="section-heading">
            <span className="section-kicker">Access Portals</span>
            <h2>Choose your login portal</h2>
            <p>
              Select your role below to jump straight into a tailored sign-in
              experience.
            </p>
          </div>

          <div className="portals-grid">
            {PORTALS.map((portal) => (
              <div key={portal.role} className="portal-card">
                <span className="portal-badge">{portal.badge}</span>
                <h3>{portal.role} Portal</h3>
                <p>{portal.description}</p>
                <Link
                  to={`/login?role=${portal.role}`}
                  className="btn btn-primary btn-block"
                >
                  {portal.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-container landing-footer-inner">
          <div>
            <strong>ResolveHub</strong> — Complaint Management System
          </div>
          <div className="landing-footer-links">
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
