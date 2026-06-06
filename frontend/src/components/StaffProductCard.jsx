import { useState } from "react";

import { apiRequest, getErrorMessage } from "../api/api";
import { resolveImageUrl } from "../utils/media";

function StaffProductCard({ product, token, onUpdated }) {
  const [name, setName] = useState(product.name);
  const [brand, setBrand] = useState(product.brand || "");
  const [price, setPrice] = useState(product.price);
  const [stock, setStock] = useState(product.stock_quantity);
  const [imageUrl, setImageUrl] = useState(product.image_url || "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const previewImage = resolveImageUrl(imageUrl);
  const availableStock = Number(stock) || 0;
  const stockState = availableStock === 0 ? "is-empty" : availableStock < 5 ? "is-low" : "is-ready";

  const handleUpdate = async () => {
    setError("");
    setSaving(true);

    try {
      await apiRequest(
        `/staff/products/${product.id}`,
        "PUT",
        {
          name: name.trim(),
          brand: brand.trim() || null,
          price: Number(price),
          stock_quantity: Number(stock),
          image_url: imageUrl.trim() || null,
        },
        token
      );
      await onUpdated?.();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to update product"));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this product?")) {
      return;
    }

    setError("");

    try {
      await apiRequest(`/staff/products/${product.id}`, "DELETE", null, token);
      await onUpdated?.();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to delete product"));
    }
  };

  return (
    <div className="staff-card">
      {previewImage ? (
        <img src={previewImage} alt={product.name} className="product-img" />
      ) : (
        <div className="product-img product-image-placeholder">No image</div>
      )}

      <div className="staff-card-header">
        <div>
          <p className="card-eyebrow">Inventory item</p>
          <h4>{name || product.name}</h4>
        </div>
        <span className={`stock-pill ${stockState}`}>
          {availableStock === 0 ? "Out" : `${availableStock} in stock`}
        </span>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="staff-card-fields">
        <label>
          Product Name
          <input type="text" value={name} onChange={(event) => setName(event.target.value)} />
        </label>

        <label>
          Brand
          <input type="text" value={brand} onChange={(event) => setBrand(event.target.value)} />
        </label>

        <div className="form-grid form-grid-two">
          <label>
            Price (Rs)
            <input
              type="number"
              min="1"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />
          </label>

          <label>
            Stock Quantity
            <input
              type="number"
              min="0"
              value={stock}
              onChange={(event) => setStock(event.target.value)}
            />
          </label>
        </div>

        <label>
          Image URL
          <input
            type="text"
            value={imageUrl}
            onChange={(event) => setImageUrl(event.target.value)}
            placeholder="/products/example.png"
          />
        </label>
      </div>

      <div className="staff-btns">
        <button type="button" onClick={handleUpdate} disabled={saving}>
          {saving ? "Saving..." : "Update"}
        </button>
        <button className="danger" onClick={handleDelete} type="button">
          Delete
        </button>
      </div>
    </div>
  );
}

export default StaffProductCard;
