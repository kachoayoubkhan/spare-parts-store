import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { apiRequest, getErrorMessage } from "../api/api";
import { AuthContext } from "../context/auth-context";
import { CartContext } from "../context/cart-context";

function Cart() {
  const { cart, cartCount, cartTotal, clearCart, removeFromCart, updateQuantity } =
    useContext(CartContext);
  const { token, user } = useContext(AuthContext);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryCity, setDeliveryCity] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setDeliveryAddress(user?.address || "");
    setDeliveryCity(user?.city || "");
    setPhone(user?.phone || "");
  }, [user]);

  const handlePlaceOrder = async (event) => {
    event.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      await apiRequest(
        "/orders/",
        "POST",
        {
          delivery_address: deliveryAddress,
          delivery_city: deliveryCity,
          phone,
          notes: notes.trim() || null,
          items: cart.map((item) => ({
            product_id: item.product_id,
            quantity: item.quantity,
          })),
        },
        token
      );

      clearCart();
      navigate("/orders", { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to place order"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-shell">
      <section className="page-intro compact">
        <p className="eyebrow">Checkout</p>
        <h1>Review your parts order before it heads to the counter.</h1>
        <p>
          Adjust quantities, confirm delivery details, and place the order from
          one clean checkout flow.
        </p>
      </section>

      {error && <p className="form-error">{error}</p>}

      {cart.length === 0 ? (
        <div className="empty-panel">
          <h2>Your cart is empty.</h2>
          <p>Add products from the catalog to build your order.</p>
          <Link to="/" className="inline-link">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="surface-card cart-items-panel">
            <div className="cart-header">
              <h2>Cart Items</h2>
              <p>{cartCount} item(s)</p>
            </div>

            {cart.map((item) => {
              const itemTotal = (Number(item.price) || 0) * item.quantity;

              return (
                <div className="cart-item" key={item.product_id}>
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.name}</p>
                    <small>
                      Rs {Number(item.price).toLocaleString()} each
                    </small>
                  </div>

                  <div className="cart-quantity">
                    <button
                      className="quantity-btn"
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product_id, item.quantity - 1)
                      }
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product_id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <p className="cart-item-total">Rs {itemTotal.toLocaleString()}</p>

                  <button
                    className="remove-btn"
                    type="button"
                    onClick={() => removeFromCart(item.product_id)}
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </section>

          <form className="checkout-form surface-card" onSubmit={handlePlaceOrder}>
            <div className="panel-heading">
              <p className="panel-kicker">Delivery</p>
              <h3>Delivery Details</h3>
              <p>Use a reachable phone number so the team can confirm your order.</p>
            </div>
            <input
              value={deliveryAddress}
              onChange={(event) => setDeliveryAddress(event.target.value)}
              placeholder="Delivery address"
              required
            />
            <div className="form-grid form-grid-two">
              <input
                value={deliveryCity}
                onChange={(event) => setDeliveryCity(event.target.value)}
                placeholder="City"
                required
              />
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Phone"
                required
              />
            </div>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Order notes (optional)"
            />

            <div className="cart-summary">
              <div className="summary-row">
                <span>Total Items</span>
                <strong>{cartCount}</strong>
              </div>
              <div className="summary-row">
                <span>Total Price</span>
                <strong>Rs {cartTotal.toLocaleString()}</strong>
              </div>
            </div>

            <div className="cart-actions">
              <button type="submit" disabled={loading}>
                {loading ? "Placing..." : "Place Order"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Cart;
