import { Link } from "react-router-dom";

export default function CartPage({ cart, setCart }) {
  if (!cart || cart.length === 0)
    return <h2 style={{ textAlign: "center" }}>Your cart is empty</h2>;

  const removeItem = (id) => {
    setCart(cart.filter((item) => item._id !== id));
  };

  const incrementQty = (id) => {
    setCart(
      cart.map((item) =>
        item._id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decrementQty = (id) => {
    setCart(
      cart.map((item) =>
        item._id === id
          ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 }
          : item
      )
    );
  };

  const total = (cart || []).reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1>Cart</h1>
        <Link to="/">Back to Products</Link>
      </header>

      {cart.map((item) => (
        <div
          key={item._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "5px",
            marginBottom: "10px",
          }}
        >
          <div>
            <h3>{item.name}</h3>
            <p>Price: ${item.price}</p>
            <p>Quantity: {item.qty}</p>
          </div>
          <div style={{ display: "flex", gap: "5px" }}>
            <button onClick={() => decrementQty(item._id)}>-</button>
            <button onClick={() => incrementQty(item._id)}>+</button>
            <button onClick={() => removeItem(item._id)}>Remove</button>
          </div>
        </div>
      ))}

      <h2>Total: ${total.toFixed(2)}</h2>
    </div>
  );
}