import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ProductDetail({ cart, setCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("FETCH ERROR:", err.response?.data || err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading product...</h2>;
  if (!product) return <h2 style={{ textAlign: "center" }}>Product not found</h2>;

  const addToCart = () => {
    if (!cart || !setCart) return;
    const existing = cart.find((item) => item._id === product._id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item._id === product._id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    alert(`${product.name} added to cart!`);
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "600px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1>{product.name}</h1>
        <Link to="/cart">Cart ({cart.length || 0})</Link>
      </header>

      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", height: "300px", objectFit: "cover" }}
      />
      <p style={{ marginTop: "10px" }}>{product.description}</p>
      <h3>${product.price}</h3>
      <button
        onClick={addToCart}
        style={{
          padding: "10px 20px",
          marginTop: "10px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Add to Cart
      </button>

      <div style={{ marginTop: "20px" }}>
        <Link to="/">Back to Products</Link>
      </div>
    </div>
  );
}