import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const ROLES = ["User", "Worker", "Admin"];

function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialRoleParam = searchParams.get("role");
  const defaultRole = ROLES.includes(initialRoleParam) ? initialRoleParam : "User";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState(defaultRole);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await register({ name, email, password, role });
      navigate("/");
    } catch (err) {
      setError(err.message || "Registration failed");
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
        <div className="auth-side-panel">
          <span className="auth-side-badge">Create Account</span>
          <h2>Join ResolveHub</h2>
          <p>
            Set up your account in seconds and start managing or reporting
            complaints with real-time transparency.
          </p>

          <ul className="auth-highlights">
            <li>
              <span className="auth-check">✓</span>
              <span>Choose User, Worker, or Admin role</span>
            </li>
            <li>
              <span className="auth-check">✓</span>
              <span>Instant access to your dashboard</span>
            </li>
            <li>
              <span className="auth-check">✓</span>
              <span>Built-in AI Assistance for faster workflows</span>
            </li>
          </ul>

          <div className="auth-side-footer">
            Already registered? <Link to={`/login?role=${role}`}>Sign in here</Link>
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-form-header">
            <h1>Create your account</h1>
            <p>Fill in your details below to get started.</p>
          </div>

          {error && (
            <div className="auth-alert" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="register-name">Full Name</label>
              <input
                id="register-name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register-email">Email Address</label>
              <input
                id="register-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register-password">Password</label>
              <div className="password-input-wrap">
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimum 4 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={4}
                  autoComplete="new-password"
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

            <div className="auth-field">
              <label htmlFor="register-role">Select Role</label>
              <select
                id="register-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="User">User</option>
                <option value="Worker">Worker</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block btn-lg"
              disabled={submitting}
            >
              {submitting ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="auth-switch-text">
            Already have an account?{" "}
            <Link to={`/login?role=${role}`}>Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
