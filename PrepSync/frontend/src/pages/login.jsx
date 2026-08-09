import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ErrorMessage from "../components/ErrorMessage";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please fill in all the fields.");
      return;
    }

    setLoading(true);
    try {
      await login(email, password);

      navigate("/auth/me", { replace: true });
    } catch (err) {
      if (!err.response) {
        setError("Network error. Please check your connection and try again.");
      } else if (err.response.status === 400) {
        setError(err.response.data.message || "Please fill in all the fields.");
      } else if (err.response.status === 401) {
        setError("Your session has expired. Please login again.");
      } else if (err.response.status === 409) {
        setError("No account found with that email.");
      } else if (err.response.status === 410) {
        setError("Incorrect password. Please try again.");
      } else if (err.response.status === 500) {
        setError("Server error. Please try again later.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="brand">
          <span className="brand-logo">P</span>
          <span className="brand-name">PrepSync</span>
        </div>

        <h1 className="auth-title">Welcome Back!</h1>
        <p className="auth-subtitle">Login to your account</p>

        <ErrorMessage message={error} />

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="clay-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="field-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              className="clay-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="clay-button" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="auth-alt">
          New to PrepSync?{" "}
          <Link className="link" to="/register">
            Create Account
          </Link>
        </p>
      </section>
    </main>
  );
}

export default Login;