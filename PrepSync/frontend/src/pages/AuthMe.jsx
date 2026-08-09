import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import ErrorMessage from "../components/ErrorMessage";

function AuthMe() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const response = await api.post("/auth/me");
        setUser(response.data);
      } catch (err) {
        if (err.response && (err.response.status === 401 || err.response.status === 400)) {
          logout();
          setError("Your session has expired. Please login again.");
          setTimeout(() => navigate("/login", { replace: true }), 1500);
        } else {
          setError("Cannot reach the server. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
  }, [navigate, setUser, logout]);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const initials = user && user.name ? user.name.trim()[0].toUpperCase() : "?";

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="brand">
          <span className="brand-logo">P</span>
          <span className="brand-name">PrepSync</span>
        </div>

        <p className="auth-subtitle">Welcome back!</p>

        <ErrorMessage message={error} />

        {loading && <p className="page-status">Loading your profile...</p>}

        {!loading && !error && user && (
          <>
            <div className="profile-avatar">{initials}</div>
            <h1 className="auth-title">{user.name}</h1>

            <div className="profile-card">
              <div className="profile-row">
                <span className="profile-label">Name</span>
                <span className="profile-value">{user.name}</span>
              </div>
              <div className="profile-row">
                <span className="profile-label">Email</span>
                <span className="profile-value">{user.email}</span>
              </div>
              <div className="profile-row">
                <span className="profile-label">Status</span>
                <span className="profile-value profile-ok">✓ Authenticated</span>
              </div>
            </div>

            <button type="button" className="clay-button clay-button-ghost" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </section>
    </main>
  );
}

export default AuthMe;