import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Our Store</h1>
      <div style={{ marginTop: "30px", display: "flex", justifyContent: "center", gap: "20px" }}>
        <Link to="/customer"><button>Customer</button></Link>
        <Link to="/admin/login"><button>Admin</button></Link>
      </div>
    </div>
  );
}