import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import Layout from "./components/Layout.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import Home from "./pages/Home.jsx";
import AddComplaint from "./pages/AddComplaint.jsx";
import AllComplaints from "./pages/AllComplaints.jsx";
import Users from "./pages/Users.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import AskAI from "./pages/AskAI.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <p className="error-text">Access denied for role: {user.role}</p>;
  }

  return children;
}

function RootEntry() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  if (!user) {
    return <LandingPage />;
  }

  return <Layout />;
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/landing" element={<LandingPage />} />

            <Route path="/" element={<RootEntry />}>
              <Route index element={<Home />} />
              <Route
                path="dashboard"
                element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                }
              />
              <Route
                path="add-complaint"
                element={
                  <ProtectedRoute allowedRoles={["User", "Admin"]}>
                    <AddComplaint />
                  </ProtectedRoute>
                }
              />
              <Route path="complaints" element={<AllComplaints />} />
              <Route
                path="users"
                element={
                  <ProtectedRoute allowedRoles={["Admin"]}>
                    <Users />
                  </ProtectedRoute>
                }
              />
              <Route
                path="ai"
                element={
                  <ProtectedRoute>
                    <AskAI />
                  </ProtectedRoute>
                }
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
