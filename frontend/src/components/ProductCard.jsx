import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../context/auth-context";
import { CartContext } from "../context/cart-context";
import { resolveImageUrl } from "../utils/media";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const imageSrc = resolveImageUrl(product.image_url);
  const availableStock = Number(product.stock_quantity) || 0;
  const isOutOfStock = availableStock === 0;
  const stockState = isOutOfStock ? "is-empty" : availableStock < 5 ? "is-low" : "is-ready";

  const handleAddToCart = () => {
    if (!token) {
      navigate("/login", { state: { from: { pathname: "/" } } });
      return;
    }

    addToCart(product);
  };

  return (
    <div className="card product-card">
      <div className="product-visual">
        <div className="product-image-frame">
          {imageSrc ? (
            <img src={imageSrc} alt={product.name} className="product-image" />
          ) : (
            <div className="product-image product-image-placeholder">
              Image unavailable
            </div>
          )}
        </div>
      </div>

      <div className="product-card-body">
        <div className="product-meta">
          <span className="product-chip">{product.category?.name || "Spare Part"}</span>
          <span className={`stock-pill ${stockState}`}>
            {isOutOfStock ? "Sold out" : availableStock < 5 ? "Low stock" : "Ready to order"}
          </span>
        </div>

        <h3>{product.name}</h3>
        <p className="product-description">
          {product.description || "Reliable daily-use part for workshop and replacement jobs."}
        </p>

        <div className="product-highlights">
          <span>Brand {product.brand || "Generic"}</span>
          <span>{availableStock} in stock</span>
        </div>

        <div className="product-price-row">
          <div>
            <p className="product-price-label">Workshop counter price</p>
            <strong>Rs {Number(product.price).toLocaleString()}</strong>
          </div>

          <button disabled={isOutOfStock} onClick={handleAddToCart}>
            {isOutOfStock
              ? "Out of Stock"
              : token
                ? "Add to Cart"
                : "Login to Buy"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
