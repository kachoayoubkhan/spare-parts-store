import { useContext, useEffect, useState } from "react";

import { apiRequest, getErrorMessage } from "../api/api";
import { AuthContext } from "../context/auth-context";

const formatStatus = (value) => value.replace(/_/g, " ");

function Orders() {
  const { token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchOrders() {
      setLoading(true);
      setError("");

      try {
        const data = await apiRequest("/orders/", "GET", null, token);
        if (!ignore) {
          setOrders(Array.isArray(data) ? data : []);
        }
      } catch (requestError) {
        if (!ignore) {
          setError(getErrorMessage(requestError, "Failed to load orders"));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchOrders();

    return () => {
      ignore = true;
    };
  }, [token]);

  const totalSpent = orders.reduce(
    (sum, order) => sum + (Number(order.total_amount) || 0),
    0
  );
  const activeOrders = orders.filter(
    (order) => !["delivered", "cancelled"].includes(order.status)
  ).length;

  return (
    <div className="orders-shell">
      <section className="page-intro">
        <p className="eyebrow">Order tracking</p>
        <h1>Follow every purchase after checkout.</h1>
        <p>
          Review delivery details, status changes, and the full item breakdown
          for each order you place.
        </p>
      </section>

      {loading ? (
        <p className="page-state">Loading your orders...</p>
      ) : error ? (
        <p className="page-state page-error">{error}</p>
      ) : orders.length === 0 ? (
        <div className="empty-panel">
          <h2>No orders placed yet.</h2>
          <p>Your confirmed purchases will appear here as soon as you check out.</p>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <article className="stat-card">
              <span>Total Orders</span>
              <strong>{orders.length}</strong>
              <p>All recorded purchases on this account.</p>
            </article>
            <article className="stat-card">
              <span>Active Orders</span>
              <strong>{activeOrders}</strong>
              <p>Orders still moving through preparation or delivery.</p>
            </article>
            <article className="stat-card">
              <span>Total Spend</span>
              <strong>Rs {totalSpent.toLocaleString()}</strong>
              <p>Combined amount across your order history.</p>
            </article>
          </div>

          <div className="orders-grid">
            {orders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-card-top">
                  <div>
                    <p className="order-kicker">Order #{order.id}</p>
                    <h3>{new Date(order.order_date).toLocaleString()}</h3>
                  </div>
                  <span className={`status ${order.status}`}>
                    {formatStatus(order.status)}
                  </span>
                </div>

                <div className="detail-grid">
                  <p>
                    <b>Total Amount:</b> Rs {Number(order.total_amount).toLocaleString()}
                  </p>
                  <p>
                    <b>Phone:</b> {order.phone}
                  </p>
                  <p>
                    <b>Delivery City:</b> {order.delivery_city}
                  </p>
                  <p>
                    <b>Delivery Address:</b> {order.delivery_address}
                  </p>
                </div>

                <div className="order-items-block">
                  <h4>Items in this order</h4>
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
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Orders;
