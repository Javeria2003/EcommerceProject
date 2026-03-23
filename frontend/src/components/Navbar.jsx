import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px",
      background: "#222",
      color: "white"
    }}>
      <h2>MyStore</h2>

      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/customer" style={linkStyle}>Products</Link>
        <Link to="/cart" style={linkStyle}>Cart</Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  marginLeft: "20px",
  textDecoration: "none",
  fontWeight: "bold"
};

export default Navbar;