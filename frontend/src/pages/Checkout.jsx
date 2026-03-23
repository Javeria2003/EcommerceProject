import React, { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [success, setSuccess] = useState(false);

  const handleCheckout = () => {
    // Mock checkout: normally send to backend
    console.log("Order placed:", { name, address, cart });
    clearCart();
    setSuccess(true);
  };

  if (success) return <p className="p-6 text-green-600 font-bold">Order successfully placed!</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-3xl font-bold text-blue-900 mb-6">Checkout</h2>
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={e => setName(e.target.value)}
        className="w-full mb-4 p-2 border rounded"
      />
      <textarea
        placeholder="Shipping Address"
        value={address}
        onChange={e => setAddress(e.target.value)}
        className="w-full mb-4 p-2 border rounded"
      />
      <button
        onClick={handleCheckout}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
      >
        Place Order
      </button>
    </div>
  );
}