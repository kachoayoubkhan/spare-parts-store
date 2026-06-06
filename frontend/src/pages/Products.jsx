import { useDeferredValue, useEffect, useState } from "react";

import { apiRequest, getErrorMessage } from "../api/api";
import ProductCard from "../components/ProductCard";
import authorizedRetailer from "../assets/authorized-retailer.jpeg";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const deferredSearchTerm = useDeferredValue(searchTerm.trim().toLowerCase());

  useEffect(() => {
    let ignore = false;

    async function fetchProducts() {
      setLoading(true);
      setError("");

      try {
        const data = await apiRequest("/products/");
        if (!ignore) {
          setProducts(Array.isArray(data) ? data : []);
        }
      } catch (requestError) {
        if (!ignore) {
          setError(getErrorMessage(requestError, "Failed to load products"));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, []);

  const filteredProducts = deferredSearchTerm
    ? products.filter((product) => {
        const searchableText = [
          product.name,
          product.brand,
          product.description,
          product.category?.name,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(deferredSearchTerm);
      })
    : products;

  const groupedProducts = filteredProducts.reduce((groups, product) => {
    const categoryName = product.category?.name || "Uncategorized";
    if (!groups[categoryName]) {
      groups[categoryName] = [];
    }
    groups[categoryName].push(product);
    return groups;
  }, {});
  const totalCategories = new Set(
    products.map((product) => product.category?.name || "Uncategorized")
  ).size;
  const availableProducts = filteredProducts.filter(
    (product) => Number(product.stock_quantity) > 0
  ).length;
  const trackedBrands = new Set(products.map((product) => product.brand).filter(Boolean)).size;

  if (loading) {
    return <p className="page-state">Loading products...</p>;
  }

  if (error) {
    return <p className="page-state page-error">{error}</p>;
  }

  return (
    <div className="products-page">
      <section className="products-hero">
        <div className="hero-copy-block">
          <p className="eyebrow">Maqpoon Autos</p>
          <h1>Find quality parts and workshop support without the clutter.</h1>
          <p className="hero-copy">
            Search the catalog, compare trusted brands, and move straight into
            booking or checkout from one cleaner storefront.
          </p>

          <div className="hero-badges">
            <span>Fast catalog search</span>
            <span>Clear stock status</span>
            <span>Booking and ordering together</span>
          </div>

          <div className="products-toolbar">
            <input
              type="search"
              placeholder="Search by product, brand, or category"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <div className="toolbar-meta">{filteredProducts.length} parts shown</div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo-card">
            <img
              src={authorizedRetailer}
              alt="Authorized retailer display for Maqpoon Autos"
              className="hero-photo"
            />
          </div>
        </div>

        <div className="hero-stats">
          <article className="hero-stat">
            <span>Categories</span>
            <strong>{totalCategories}</strong>
            <p>Organized sections for faster browsing.</p>
          </article>
          <article className="hero-stat">
            <span>Available now</span>
            <strong>{availableProducts}</strong>
            <p>Items currently ready to add into the cart.</p>
          </article>
          <article className="hero-stat">
            <span>Brands tracked</span>
            <strong>{trackedBrands}</strong>
            <p>Known names surfaced across the catalog.</p>
          </article>
        </div>
      </section>

      {Object.keys(groupedProducts).length === 0 ? (
        <div className="empty-panel">
          <h2>No products match your search.</h2>
          <p>Try a different brand, category, or spare-part keyword.</p>
        </div>
      ) : (
        Object.entries(groupedProducts).map(([category, categoryProducts]) => (
          <section key={category} className="product-section">
            <div className="section-heading">
              <div>
                <p className="panel-kicker">Catalog section</p>
                <h2>{category}</h2>
              </div>
              <span>{categoryProducts.length} item(s)</span>
            </div>

            <div className="products-grid">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

export default Products;
