import { useCallback, useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { apiRequest, getErrorMessage } from "../api/api";
import StaffBookingCard from "../components/StaffBookingCard";
import { AuthContext } from "../context/auth-context";

function StaffBookings() {
  const { token } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest("/staff/bookings/", "GET", null, token);
      setBookings(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to load bookings"));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const openBookings = bookings.filter((booking) =>
    ["pending", "confirmed", "in_progress"].includes(booking.status)
  ).length;
  const completedBookings = bookings.filter((booking) => booking.status === "completed").length;
  const cancelledBookings = bookings.filter((booking) => booking.status === "cancelled").length;

  if (loading) {
    return <p className="page-state">Loading staff bookings...</p>;
  }

  return (
    <div className="staff-dashboard">
      <section className="page-intro compact">
        <p className="eyebrow">Service workspace</p>
        <h1>Manage workshop bookings from one dedicated page.</h1>
        <p>
          Review customer requests, confirm service slots, and update repair progress
          without mixing booking work into the main dashboard.
        </p>

        <div className="dashboard-hero-actions">
          <Link to="/staff" className="button-link button-link-secondary">
            Back to Dashboard
          </Link>
        </div>
      </section>

      {error && <p className="form-error">{error}</p>}

      {!error && (
        <div className="stats-grid">
          <article className="stat-card">
            <span>Total Bookings</span>
            <strong>{bookings.length}</strong>
            <p>All workshop requests currently recorded.</p>
          </article>
          <article className="stat-card">
            <span>Open Bookings</span>
            <strong>{openBookings}</strong>
            <p>Requests still waiting for completion.</p>
          </article>
          <article className="stat-card">
            <span>Completed</span>
            <strong>{completedBookings}</strong>
            <p>Jobs already marked complete by staff.</p>
          </article>
          <article className="stat-card">
            <span>Cancelled</span>
            <strong>{cancelledBookings}</strong>
            <p>Requests that were closed without service.</p>
          </article>
        </div>
      )}

      <section className="dashboard-section surface-card">
        <div className="panel-heading">
          <p className="panel-kicker">Service queue</p>
          <h2>Manage Bookings</h2>
          <p>Confirm, progress, or complete repair requests from one focused workspace.</p>
        </div>

        {bookings.length === 0 ? (
          <div className="empty-panel subtle">
            <h2>No bookings yet.</h2>
            <p>Incoming workshop requests will appear here.</p>
          </div>
        ) : (
          <div className="dashboard-stack">
            {bookings.map((booking) => (
              <StaffBookingCard
                key={booking.id}
                booking={booking}
                token={token}
                onUpdated={fetchBookings}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default StaffBookings;
