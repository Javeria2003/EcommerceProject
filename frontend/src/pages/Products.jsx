// src/pages/Products.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/products") // fetch from backend
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch products error:", err);
        setLoading(false);
      });
  }, []);

  const addToCart = (product) => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = storedCart.find(p => p._id === product._id);
    if (existing) existing.quantity += 1;
    else storedCart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(storedCart));
    alert(`${product.name} added to cart`);
  };

  if (loading) return <p>Loading products...</p>;
  if (!products.length) return <p>No products found.</p>;

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {products.map(p => (
        <div
          key={p._id}
          style={{ border: "1px solid #ccc", padding: "10px", width: "220px" }}
        >
          <img
            src={`http://localhost:3000${p.image}`}
            alt={p.name}
            style={{ width: "100%", height: "150px", objectFit: "cover" }}
            onError={e => e.target.src="https://via.placeholder.com/200x150?text=No+Image"}
          />
          <h3>{p.name}</h3>
          <p>${p.price}</p>
          <button onClick={() => addToCart(p)}>Add to Cart</button>
          <Link to={`/product/${p._id}`}><button>View</button></Link>
        </div>
      ))}
    </div>
  );
}