import React from "react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, increment, decrement, removeItem } = useCart();

  if (cart.length === 0) return <p className="p-6">Your cart is empty.</p>;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-blue-900 mb-6">Your Cart</h2>
      <div className="space-y-4">
        {cart.map(item => (
          <div key={item._id} className="flex items-center justify-between p-4 bg-white rounded shadow">
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
            <div className="flex-1 ml-4">
              <h3 className="font-semibold text-blue-800">{item.name}</h3>
              <p className="text-gray-600">${item.price}</p>
              <div className="flex items-center mt-2 space-x-2">
                <button onClick={() => decrement(item._id)} className="bg-gray-200 px-2 rounded">-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increment(item._id)} className="bg-gray-200 px-2 rounded">+</button>
                <button onClick={() => removeItem(item._id)} className="bg-red-600 text-white px-2 rounded">Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}