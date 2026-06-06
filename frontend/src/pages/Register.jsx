import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { apiRequest, getErrorMessage } from "../api/api";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setSubmitting(true);

    try {
      await apiRequest("/auth/register", "POST", {
        full_name: fullName,
        email,
        password,
        phone: phone.trim() || null,
        address: address.trim() || null,
        city: city.trim() || null,
      });

      navigate("/login", { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Registration failed"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <section className="auth-panel">
        <p className="eyebrow">Customer setup</p>
        <h1>Create one account for faster orders and workshop follow-up.</h1>
        <p className="auth-panel-copy">
          Set up your details once so checkout, order history, and bookings stay organized.
        </p>

        <ul className="auth-panel-list">
          <li>Save your contact details once for faster future checkout.</li>
          <li>Keep orders, deliveries, and repair requests inside one account.</li>
        </ul>

        <div className="auth-panel-note">
          <span>Quick setup</span>
          <p>You can add optional phone, city, and address details now for smoother follow-up later.</p>
        </div>
      </section>

      <section className="auth-card register-card">
        <div className="auth-card-header">
          <p className="panel-kicker">New account</p>
          <h2>Customer Registration</h2>
          <p>Use accurate contact details so deliveries and workshop follow-ups stay easy.</p>
        </div>

        {error && <p className="error">{error}</p>}

        <form className="auth-form register-form" onSubmit={handleSubmit}>
          <label className="auth-field">
            <span>Full Name</span>
            <input
              placeholder="Enter your full name"
              value={fullName}
              required
              onChange={(event) => setFullName(event.target.value)}
            />
          </label>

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

          <div className="form-grid form-grid-two">
            <label className="auth-field">
              <span>Password</span>
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                required
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>

            <label className="auth-field">
              <span>Confirm Password</span>
              <input
                type="password"
                placeholder="Repeat your password"
                value={confirmPassword}
                required
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
            </label>
          </div>

          <div className="form-grid form-grid-two">
            <label className="auth-field">
              <span>Phone</span>
              <input
                placeholder="Optional phone number"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </label>

            <label className="auth-field">
              <span>City</span>
              <input
                placeholder="Your city"
                value={city}
                onChange={(event) => setCity(event.target.value)}
              />
            </label>
          </div>

          <label className="auth-field">
            <span>Address</span>
            <input
              placeholder="Street or delivery address"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
            />
          </label>

          <button type="submit" disabled={submitting}>
            {submitting ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="auth-note">
          Your profile helps with faster checkout and clearer workshop communication later.
        </p>

        <p className="register-text auth-footer-text">
          Already have an account?{" "}
          <Link to="/login" className="inline-link">
            Login
          </Link>
        </p>
      </section>
    </div>
  );
}

export default Register;
