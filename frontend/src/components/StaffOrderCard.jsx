import { useState } from "react";

import { apiRequest, getErrorMessage } from "../api/api";

const formatStatus = (value) => value.replace(/_/g, " ");

function StaffOrderCard({ order, token, onUpdated }) {
  const [status, setStatus] = useState(order.status);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleUpdateStatus = async () => {
    setError("");
    setSaving(true);

    try {
      await apiRequest(`/staff/orders/${order.id}`, "PUT", { status }, token);
      await onUpdated?.();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to update order"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="staff-order-card">
      {error && <p className="form-error">{error}</p>}

      <div className="staff-card-header">
        <div>
          <p className="card-eyebrow">Order #{order.id}</p>
          <h4>Customer #{order.customer_id}</h4>
          <p className="staff-card-subtitle">
            Rs {Number(order.total_amount).toLocaleString()} total
          </p>
        </div>
        <span className={`status ${status}`}>{formatStatus(status)}</span>
      </div>

      <div className="detail-grid">
        <p><b>Order Date:</b> {new Date(order.order_date).toLocaleString()}</p>
        <p><b>Phone:</b> {order.phone}</p>
        <p><b>City:</b> {order.delivery_city}</p>
        <p><b>Address:</b> {order.delivery_address}</p>
      </div>

      <h4>Items</h4>
      <ul className="order-items">
        {order.items.map((item) => (
          <li key={`${order.id}-${item.product_id}`}>
            <span>{item.product_name}</span>
            <span>Qty {item.quantity}</span>
            <span>Rs {Number(item.unit_price).toLocaleString()}</span>
            <span>Subtotal Rs {Number(item.subtotal).toLocaleString()}</span>
          </li>
        ))}
      </ul>

      <div className="staff-action-row">
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <button type="button" onClick={handleUpdateStatus} disabled={saving}>
          {saving ? "Saving..." : "Update Status"}
        </button>
      </div>
    </div>
  );
}

export default StaffOrderCard;
