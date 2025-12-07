// src/pages/home/HomePage.jsx
import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import { formatMoney } from "../../utils/money";
import "./HomePage.css";

export function HomePage({ cart }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    axios
      .get("/api/products")
      .then((res) => {
        if (mounted) setProducts(res.data || []);
      })
      .catch((err) => {
        console.error("Failed to load products:", err);
        setError("Failed to load products");
        if (mounted) setProducts([]);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <title>Ecommerce Project</title>
      <Header cart={cart} />

      <div className="home-page">
        <div className="products-grid">
          {error && <div className="error-message">{error}</div>}

          {products.map((product) => {
            return (
              <div key={product.id} className="product-container">
                <div className="product-image-container">
                  <img
                    className="product-image"
                    src={product.image}
                    alt={product.name || "product image"}
                  />
                </div>

                <div className="product-name limit-text-to-2-lines">
                  {product.name}
                </div>

                <div className="product-rating-container">
                  <img
                    className="product-rating-stars"
                    src={`images/ratings/rating-${
                      (product.rating?.stars ?? 0) * 10
                    }.png`}
                    alt={`${product.rating?.stars ?? 0} star rating`}
                  />
                  <div className="product-rating-count link-primary">
                    {product.rating?.count ?? 0}
                  </div>
                </div>

                <div className="product-price">
                  {typeof product.priceCents !== "undefined"
                    ? formatMoney(product.priceCents)
                    : "—"}
                </div>

                <div className="product-quantity-container">
                  <select>
                    {[...Array(10)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="product-spacer" />

                <div className="added-to-cart">
                  <img src="images/icons/checkmark.png" alt="added" />
                  Added
                </div>

                <button className="add-to-cart-button button-primary">
                  Add to Cart
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
