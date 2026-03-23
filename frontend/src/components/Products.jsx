import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!products.length) return <p>No Products Found</p>;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "30px", padding: "20px", justifyItems: "center" }}>
      {products.map(p => (
        <div key={p._id} style={{ border: "1px solid #ddd", borderRadius: "12px", padding: "15px", textAlign: "center", boxShadow: "0 3px 10px rgba(0,0,0,0.1)", width: "200px", backgroundColor: "#fff" }}>
          <img src={p.image} alt={p.name} style={{ width: "150px", height: "150px", objectFit: "cover" }} />
          <h3 style={{ marginTop: "12px", fontSize: "16px" }}>{p.name}</h3>
          <p>${p.price}</p>
          <Link to={`/product/${p._id}`} style={{ color: "blue", textDecoration: "underline" }}>View Details</Link>
        </div>
      ))}
    </div>
  );
};

export default Products;
