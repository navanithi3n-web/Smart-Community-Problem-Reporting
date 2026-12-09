import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const ROLE_INFO = {
  User: {
    title: "User Portal",
    subtitle: "Sign in to submit complaints, attach photos, and track resolutions.",
    highlights: [
      "Submit categorized complaints in seconds",
      "Track live status updates in real time",
      "Get instant help from AI Assistance",
    ],
  },
  Worker: {
    title: "Worker Portal",
    subtitle: "Sign in to view assigned issues and update field resolution progress.",
    highlights: [
      "View incoming and active complaints",
      "Update statuses to In Progress or Resolved",
      "Collaborate with live Socket.IO updates",
    ],
  },
  Admin: {
    title: "Admin Portal",
    subtitle: "Sign in to oversee complaints, manage users, and monitor metrics.",
    highlights: [
      "Full visibility across all complaint statuses",
      "Manage registered users and roles",
      "Edit, resolve, or remove records securely",
    ],
  },
};

const ROLES = ["User", "Worker", "Admin"];

function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialRoleParam = searchParams.get("role");
  const defaultRole = ROLES.includes(initialRoleParam) ? initialRoleParam : "User";

  const [selectedRole, setSelectedRole] = useState(defaultRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/" replace />;
  }

  const activeInfo = ROLE_INFO[selectedRole];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login({ email, password });
      navigate("/");
    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-topbar">
        <Link to="/" className="landing-brand">
          <span className="landing-brand-dot" />
          <span>ResolveHub</span>
        </Link>
        <Link to="/" className="btn btn-ghost">
          ← Back to Home
        </Link>
      </div>

      <div className="auth-shell">
        {/* Left Info Panel */}
        <div className="auth-side-panel">
          <span className="auth-side-badge">{selectedRole} Access</span>
          <h2>{activeInfo.title}</h2>
          <p>{activeInfo.subtitle}</p>

          <ul className="auth-highlights">
            {activeInfo.highlights.map((item) => (
              <li key={item}>
                <span className="auth-check">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="auth-side-footer">
            New to ResolveHub?{" "}
            <Link to={`/register?role=${selectedRole}`}>Create an account</Link>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="auth-form-panel">
          <div className="auth-form-header">
            <h1>Welcome back</h1>
            <p>Choose your portal and enter your credentials to continue.</p>
          </div>

          {/* Role Selector Tabs */}
          <div className="role-tabs" role="tablist" aria-label="Select login portal">
            {ROLES.map((role) => (
              <button
                key={role}
                type="button"
                role="tab"
                aria-selected={selectedRole === role}
                className={`role-tab ${selectedRole === role ? "active" : ""}`}
                onClick={() => setSelectedRole(role)}
              >
                {role}
              </button>
            ))}
          </div>

          {error && (
            <div className="auth-alert" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="login-email">Email Address</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">Password</label>
              <div className="password-input-wrap">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block btn-lg"
              disabled={submitting}
            >
              {submitting ? "Signing in..." : `Sign in to ${selectedRole} Portal`}
            </button>
          </form>

          <p className="auth-switch-text">
            Don&apos;t have an account?{" "}
            <Link to={`/register?role=${selectedRole}`}>Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
