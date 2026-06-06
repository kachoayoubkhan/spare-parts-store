import { useCallback, useContext, useEffect, useState } from "react";

import { apiRequest, getErrorMessage } from "../api/api";
import AddProductForm from "../components/AddProductForm";
import StaffBookingCard from "../components/StaffBookingCard";
import StaffOrderCard from "../components/StaffOrderCard";
import StaffProductCard from "../components/StaffProductCard";
import { AuthContext } from "../context/auth-context";

function StaffDashboard() {
  const { token } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [productsData, categoriesData, bookingsData, ordersData] =
        await Promise.all([
          apiRequest("/products/", "GET", null, token),
          apiRequest("/categories/", "GET", null, token),
          apiRequest("/staff/bookings/", "GET", null, token),
          apiRequest("/staff/orders/", "GET", null, token),
        ]);

      setProducts(Array.isArray(productsData) ? productsData : []);
      setCategories(Array.isArray(categoriesData) ? categoriesData : []);
      setBookings(Array.isArray(bookingsData) ? bookingsData : []);
      setOrders(Array.isArray(ordersData) ? ordersData : []);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to load dashboard"));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const groupedProducts = categories.map((category) => ({
    ...category,
    products: products.filter((product) => product.category?.id === category.id),
  }));
  const pendingBookings = bookings.filter((booking) =>
    ["pending", "confirmed", "in_progress"].includes(booking.status)
  ).length;
  const activeOrders = orders.filter((order) =>
    ["pending", "processing", "shipped"].includes(order.status)
  ).length;
  const inventoryValue = products.reduce(
    (sum, product) =>
      sum + (Number(product.price) || 0) * (Number(product.stock_quantity) || 0),
    0
  );

  if (loading) {
    return <p className="page-state">Loading dashboard...</p>;
  }

  return (
    <div className="staff-dashboard">
      <section className="dashboard-hero">
        <div>
          <p className="eyebrow">Staff control room</p>
          <h1>Run the storefront, workshop queue, and order desk from one screen.</h1>
          <p>
            Publish products, update inventory, approve bookings, and move
            customer orders forward without jumping between pages.
          </p>
        </div>

        <div className="stats-grid dashboard-stats">
          <article className="stat-card">
            <span>Products</span>
            <strong>{products.length}</strong>
            <p>Total inventory records in the catalog.</p>
          </article>
          <article className="stat-card">
            <span>Open bookings</span>
            <strong>{pendingBookings}</strong>
            <p>Requests still waiting for completion.</p>
          </article>
          <article className="stat-card">
            <span>Active orders</span>
            <strong>{activeOrders}</strong>
            <p>Orders still moving through the pipeline.</p>
          </article>
          <article className="stat-card">
            <span>Inventory value</span>
            <strong>Rs {inventoryValue.toLocaleString()}</strong>
            <p>Approximate total value of current stock.</p>
          </article>
        </div>
      </section>

      {error && <p className="form-error">{error}</p>}

      <section className="dashboard-section surface-card">
        <div className="panel-heading">
          <p className="panel-kicker">Inventory</p>
          <h2>Manage Products</h2>
          <p>Each category keeps edit, stock, price, and delete controls close together.</p>
        </div>

        {groupedProducts.map((category) => (
          <div key={category.id} className="category-section">
            <div className="category-header">
              <div>
                <p className="card-eyebrow">Category</p>
                <h4>{category.name}</h4>
              </div>
              <button
                className="add-btn"
                onClick={() => {
                  setActiveCategoryId(category.id);
                  setShowAddForm(true);
                }}
              >
                Add Product
              </button>
            </div>

            {category.products.length === 0 ? (
              <p className="empty-text">No products in this category yet.</p>
            ) : (
              <div className="product-grid">
                {category.products.map((product) => (
                  <StaffProductCard
                    key={product.id}
                    product={product}
                    token={token}
                    onUpdated={fetchData}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </section>

      {showAddForm && (
        <div className="modal">
          <div className="modal-content">
            <AddProductForm
              categoryId={activeCategoryId}
              token={token}
              onClose={() => {
                setShowAddForm(false);
                setActiveCategoryId(null);
              }}
              onSuccess={fetchData}
            />
          </div>
        </div>
      )}

      <section className="dashboard-section surface-card">
        <div className="panel-heading">
          <p className="panel-kicker">Service queue</p>
          <h3>Manage Bookings</h3>
          <p>Confirm, progress, or complete repair requests from the same panel.</p>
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
                onUpdated={fetchData}
              />
            ))}
          </div>
        )}
      </section>

      <section className="dashboard-section surface-card">
        <div className="panel-heading">
          <p className="panel-kicker">Fulfillment</p>
          <h3>Manage Orders</h3>
          <p>Move product orders from pending to delivered with item and status visibility.</p>
        </div>

        {orders.length === 0 ? (
          <div className="empty-panel subtle">
            <h2>No orders yet.</h2>
            <p>Customer orders will populate here once checkout starts happening.</p>
          </div>
        ) : (
          <div className="dashboard-stack">
            {orders.map((order) => (
              <StaffOrderCard
                key={order.id}
                order={order}
                token={token}
                onUpdated={fetchData}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default StaffDashboard;
