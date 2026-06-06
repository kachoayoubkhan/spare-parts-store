import { useState } from "react";

import { apiRequest, getErrorMessage } from "../api/api";

const formatStatus = (value) => value.replace(/_/g, " ");

function StaffBookingCard({ booking, token, onUpdated }) {
  const [status, setStatus] = useState(booking.status);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleUpdateStatus = async () => {
    setError("");
    setSaving(true);

    try {
      await apiRequest(`/staff/bookings/${booking.id}`, "PUT", { status }, token);
      await onUpdated?.();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to update booking"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card booking-card staff-booking-card">
      {error && <p className="form-error">{error}</p>}

      <div className="staff-card-header">
        <div>
          <p className="card-eyebrow">Customer #{booking.customer_id}</p>
          <h4>{booking.vehicle_type}</h4>
          <p className="staff-card-subtitle">{booking.service_type}</p>
        </div>
        <span className={`status ${status}`}>{formatStatus(status)}</span>
      </div>

      <div className="detail-grid">
        <p><b>Vehicle Model:</b> {booking.vehicle_model || "N/A"}</p>
        <p><b>Registration:</b> {booking.registration_number || "N/A"}</p>
        <p><b>Preferred Date:</b> {booking.preferred_date}</p>
        <p><b>Preferred Time:</b> {booking.preferred_time}</p>
      </div>

      {booking.description && (
        <p>
          <b>Notes:</b> {booking.description}
        </p>
      )}

      <div className="staff-action-row">
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <button type="button" onClick={handleUpdateStatus} disabled={saving}>
          {saving ? "Saving..." : "Update Status"}
        </button>
      </div>
    </div>
  );
}

export default StaffBookingCard;
