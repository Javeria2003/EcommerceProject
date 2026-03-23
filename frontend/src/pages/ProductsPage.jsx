import React, { useState, useEffect } from "react";

function ProductsPage({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div>
      <h1>Products</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((p) => (
          <div key={p._id} style={{ border: "1px solid gray", padding: "10px", width: "200px" }}>
            <img src={p.imageUrl} alt={p.name} style={{ width: "100%" }} />
            <h3>{p.name}</h3>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;