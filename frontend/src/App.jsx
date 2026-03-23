import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import CustomerPage from "./pages/CustomerPage";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import AdminPage from "./pages/AdminPage"; // Assuming you have AdminPage
import { useState } from "react";
import HomePage from "./pages/HomePage.jsx";


function App() {
  const [cart, setCart] = useState([]); // Global cart

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/customer"
          element={<CustomerPage cart={cart} setCart={setCart} />}
        />
        <Route
          path="/product/:id"
          element={<ProductDetail cart={cart} setCart={setCart} />}
        />
        <Route
          path="/cart"
          element={<CartPage cart={cart} setCart={setCart} />}
        />
        <Route path="/admin" element={<AdminPage />} />
        
<Route path="/customer" element={<HomePage cart={cart} setCart={setCart} />} />
      </Routes>
    </Router>
  );
}

export default App;