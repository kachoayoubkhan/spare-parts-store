import { useCallback, useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { apiRequest, getErrorMessage } from "../api/api";
import StaffOrderCard from "../components/StaffOrderCard";
import { AuthContext } from "../context/auth-context";

function StaffOrders() {
  const { token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest("/staff/orders/", "GET", null, token);
      setOrders(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to load orders"));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const activeOrders = orders.filter((order) =>
    ["pending", "processing", "shipped"].includes(order.status)
  ).length;
  const deliveredOrders = orders.filter((order) => order.status === "delivered").length;
  const totalValue = orders.reduce(
    (sum, order) => sum + (Number(order.total_amount) || 0),
    0
  );

  if (loading) {
    return <p className="page-state">Loading staff orders...</p>;
  }

  return (
    <div className="staff-dashboard">
      <section className="page-intro compact">
        <p className="eyebrow">Fulfillment workspace</p>
        <h1>Manage customer orders from one dedicated page.</h1>
        <p>
          Review delivery details, inspect ordered items, and update each order
          status without mixing fulfillment work into the main dashboard.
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
            <span>Total Orders</span>
            <strong>{orders.length}</strong>
            <p>All customer orders currently recorded.</p>
          </article>
          <article className="stat-card">
            <span>Active Orders</span>
            <strong>{activeOrders}</strong>
            <p>Orders still moving through preparation or delivery.</p>
          </article>
          <article className="stat-card">
            <span>Delivered</span>
            <strong>{deliveredOrders}</strong>
            <p>Orders already completed for customers.</p>
          </article>
          <article className="stat-card">
            <span>Total Value</span>
            <strong>Rs {totalValue.toLocaleString()}</strong>
            <p>Combined value across all current staff-visible orders.</p>
          </article>
        </div>
      )}

      <section className="dashboard-section surface-card">
        <div className="panel-heading">
          <p className="panel-kicker">Order queue</p>
          <h2>Manage Orders</h2>
          <p>Update the status of each order and review customer delivery details here.</p>
        </div>

        {orders.length === 0 ? (
          <div className="empty-panel subtle">
            <h2>No orders yet.</h2>
            <p>Customer orders will appear here once checkout activity starts.</p>
          </div>
        ) : (
          <div className="dashboard-stack">
            {orders.map((order) => (
              <StaffOrderCard
                key={order.id}
                order={order}
                token={token}
                onUpdated={fetchOrders}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default StaffOrders;
