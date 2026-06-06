import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { apiRequest, getErrorMessage } from "../api/api";
import { AuthContext } from "../context/auth-context";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isStaff, setIsStaff] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { login, token, role, authLoading } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!authLoading && token) {
      navigate(role === "staff" ? "/staff" : "/", { replace: true });
    }
  }, [authLoading, navigate, role, token]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const endpoint = isStaff ? "/staff/login" : "/auth/login";
      const data = await apiRequest(endpoint, "POST", { email, password });

      login(data.access_token, isStaff ? "staff" : "customer");

      const requestedPath = location.state?.from?.pathname;
      const nextPath =
        isStaff || !requestedPath || requestedPath.startsWith("/staff")
          ? isStaff
            ? "/staff"
            : "/"
          : requestedPath;

      navigate(nextPath, { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Login failed"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <section className="auth-panel">
        <p className="eyebrow">{isStaff ? "Staff portal" : "Customer access"}</p>
        <h1>
          {isStaff
            ? "Manage inventory, orders, and workshop bookings in one place."
            : "Keep parts, bookings, and orders together."}
        </h1>
        <p className="auth-panel-copy">
          {isStaff
            ? "Use the staff dashboard to update stock, review customer requests, and move orders through each stage."
            : "Sign in once to continue shopping, follow repair bookings, and review order history without extra steps."}
        </p>

        <ul className="auth-panel-list">
          <li>
            {isStaff
              ? "Update stock, pricing, and product details from one dashboard."
              : "Your cart activity, bookings, and order history stay connected."}
          </li>
          <li>
            {isStaff
              ? "Review bookings and order progress without switching between pages."
              : "Repeat orders and workshop follow-up become much easier."}
          </li>
        </ul>

        <div className="auth-panel-note">
          <span>{isStaff ? "Internal access" : "Simple account access"}</span>
          <p>
            {isStaff
              ? "Only approved staff accounts should continue into the operations dashboard."
              : "Use your customer account to pick up where you left off."}
          </p>
        </div>
      </section>

      <section className="auth-card">
        <div className="auth-card-header">
          <p className="panel-kicker">Account sign in</p>
          <h2>{isStaff ? "Staff Login" : "Customer Login"}</h2>
          <p>
            {isStaff
              ? "Restricted access for internal operations."
              : "Use your customer account to continue."}
            </p>
        </div>

        <div className="auth-role-switch">
          <button
            type="button"
            className={!isStaff ? "role-tab is-active" : "role-tab"}
            onClick={() => setIsStaff(false)}
          >
            Customer
          </button>
          <button
            type="button"
            className={isStaff ? "role-tab is-active" : "role-tab"}
            onClick={() => setIsStaff(true)}
          >
            Staff
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-field">
            <span>Email Address</span>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              required
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label className="auth-field">
            <span>Password</span>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              required
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <button type="submit" disabled={submitting}>
            {submitting
              ? "Signing in..."
              : isStaff
                ? "Login as Staff"
                : "Login as Customer"}
          </button>
        </form>

        <p className="auth-note">
          {isStaff
            ? "Only approved staff accounts should continue into the dashboard."
            : "Use the same account later to track orders, bookings, and cart activity."}
        </p>

        {!isStaff && (
          <p className="register-text auth-footer-text">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="inline-link">
              Register
            </Link>
          </p>
        )}
      </section>
    </div>
  );
}

export default Login;
