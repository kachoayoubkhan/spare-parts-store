import { useContext, useEffect, useState } from "react";

import { apiRequest, getErrorMessage } from "../api/api";
import { AuthContext } from "../context/auth-context";

const formatStatus = (value) => value.replace(/_/g, " ");

function Booking() {
  const { token } = useContext(AuthContext);
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [description, setDescription] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    let ignore = false;

    async function fetchBookings() {
      setPageLoading(true);
      setError("");

      try {
        const data = await apiRequest("/bookings/my", "GET", null, token);
        if (!ignore) {
          setBookings(Array.isArray(data) ? data : []);
        }
      } catch (requestError) {
        if (!ignore) {
          setError(getErrorMessage(requestError, "Failed to load bookings"));
        }
      } finally {
        if (!ignore) {
          setPageLoading(false);
        }
      }
    }

    fetchBookings();

    return () => {
      ignore = true;
    };
  }, [token]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const newBooking = await apiRequest(
        "/bookings/",
        "POST",
        {
          vehicle_type: vehicleType,
          vehicle_model: vehicleModel.trim() || null,
          registration_number: registrationNumber.trim() || null,
          service_type: serviceType,
          description: description.trim() || null,
          preferred_date: preferredDate,
          preferred_time: preferredTime,
        },
        token
      );

      setBookings((currentBookings) => [newBooking, ...currentBookings]);
      setVehicleType("");
      setVehicleModel("");
      setRegistrationNumber("");
      setServiceType("");
      setDescription("");
      setPreferredDate("");
      setPreferredTime("");
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to create booking"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-shell">
      <section className="page-intro">
        <p className="eyebrow">Workshop booking</p>
        <h1>Schedule repair work without leaving the parts store.</h1>
        <p>
          Share your vehicle details, request a time slot, and track every
          booking update from the same customer account.
        </p>
      </section>

      {error && <p className="form-error">{error}</p>}

      <div className="booking-layout">
        <section className="surface-card booking-form-card">
          <div className="panel-heading">
            <p className="panel-kicker">New booking</p>
            <h2>Create Repair Booking</h2>
            <p>Tell the workshop what vehicle you have and when you want to visit.</p>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-grid form-grid-two">
              <input
                placeholder="Vehicle Type"
                value={vehicleType}
                required
                onChange={(event) => setVehicleType(event.target.value)}
              />

              <input
                placeholder="Vehicle Model"
                value={vehicleModel}
                onChange={(event) => setVehicleModel(event.target.value)}
              />
            </div>

            <div className="form-grid form-grid-two">
              <input
                placeholder="Registration Number"
                value={registrationNumber}
                onChange={(event) => setRegistrationNumber(event.target.value)}
              />

              <input
                placeholder="Service Type"
                value={serviceType}
                required
                onChange={(event) => setServiceType(event.target.value)}
              />
            </div>

            <textarea
              placeholder="Description / Notes"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />

            <div className="form-grid form-grid-two">
              <input
                type="date"
                value={preferredDate}
                min={today}
                required
                onChange={(event) => setPreferredDate(event.target.value)}
              />

              <input
                type="time"
                value={preferredTime}
                required
                onChange={(event) => setPreferredTime(event.target.value)}
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Booking..." : "Create Booking"}
            </button>
          </form>
        </section>

        <section className="surface-card booking-history">
          <div className="panel-heading">
            <p className="panel-kicker">Tracking</p>
            <h3>My Bookings</h3>
            <p>Keep an eye on progress from pending approval to completed work.</p>
          </div>

          <div className="booking-list">
            {pageLoading ? (
              <p className="page-state">Loading bookings...</p>
            ) : bookings.length === 0 ? (
              <div className="empty-panel subtle">
                <h2>No bookings yet.</h2>
                <p>Your first service request will appear here.</p>
              </div>
            ) : (
              bookings.map((booking) => (
                <div key={booking.id} className="booking-card customer-booking-card">
                  <div className="booking-card-top">
                    <div>
                      <h3>{booking.vehicle_type}</h3>
                      <p>{booking.service_type}</p>
                    </div>
                    <span className={`status ${booking.status}`}>
                      {formatStatus(booking.status)}
                    </span>
                  </div>

                  <div className="detail-grid">
                    <p>
                      <b>Vehicle Model:</b> {booking.vehicle_model || "Not provided"}
                    </p>
                    <p>
                      <b>Registration:</b> {booking.registration_number || "N/A"}
                    </p>
                    <p>
                      <b>Date:</b> {booking.preferred_date}
                    </p>
                    <p>
                      <b>Time:</b> {booking.preferred_time}
                    </p>
                  </div>

                  {booking.description && (
                    <p>
                      <b>Notes:</b> {booking.description}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Booking;
