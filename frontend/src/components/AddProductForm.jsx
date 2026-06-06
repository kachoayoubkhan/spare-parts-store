import { useState } from "react";

import { apiRequest, getErrorMessage } from "../api/api";

function AddProductForm({ categoryId, token, onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock_quantity: "",
    image_url: "",
    brand: "",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await apiRequest(
        "/products/",
        "POST",
        {
          ...form,
          category_id: categoryId,
          price: Number(form.price),
          stock_quantity: Number(form.stock_quantity || 0),
          image_url: form.image_url.trim() || null,
          brand: form.brand.trim() || null,
          description: form.description.trim() || null,
        },
        token
      );

      await onSuccess?.();
      onClose?.();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to add product"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <p className="panel-kicker">Inventory</p>
        <h4>Add Product</h4>
        <p>Fill in the details carefully so the catalog stays consistent.</p>
      </div>

      {error && <p className="form-error">{error}</p>}

      <input
        name="name"
        placeholder="Product Name"
        onChange={handleChange}
        value={form.name}
        required
      />
      <input
        name="brand"
        placeholder="Brand"
        onChange={handleChange}
        value={form.brand}
      />
      <div className="form-grid form-grid-two">
        <input
          name="price"
          type="number"
          min="1"
          placeholder="Price"
          onChange={handleChange}
          value={form.price}
          required
        />
        <input
          name="stock_quantity"
          type="number"
          min="0"
          placeholder="Stock"
          onChange={handleChange}
          value={form.stock_quantity}
        />
      </div>
      <input
        name="image_url"
        placeholder="/products/example.png or https://..."
        onChange={handleChange}
        value={form.image_url}
      />
      <textarea
        name="description"
        placeholder="Description"
        onChange={handleChange}
        value={form.description}
      />

      <div className="staff-btns">
        <button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Save"}
        </button>
        <button type="button" className="danger" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default AddProductForm;
