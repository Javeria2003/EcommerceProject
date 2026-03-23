import { Link } from "react-router-dom";

export default function LandingPage() {
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    gap: "20px",
    backgroundColor: "#f0f2f5",
    fontFamily: "Arial, sans-serif",
  };

  const buttonStyle = {
    padding: "15px 30px",
    fontSize: "18px",
    textDecoration: "none",
    color: "white",
    backgroundColor: "#007bff",
    borderRadius: "5px",
  };

  return (
    <div style={containerStyle}>
      <h1>Welcome to MyStore</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/customer" style={buttonStyle}>
          Customer
        </Link>
        <Link to="/admin" style={buttonStyle}>
          Admin
        </Link>
      </div>
    </div>
  );
}