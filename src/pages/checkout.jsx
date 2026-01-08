import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
  const [cart, setCart] = useState(
    savedCart.map(item => ({ ...item, qty: item.qty || 1 }))
  );

  // Increase quantity
  const increaseQty = (index) => {
    const updated = [...cart];
    updated[index].qty++;
    setCart(updated);
  };

  // Decrease quantity
  const decreaseQty = (index) => {
    const updated = [...cart];
    if (updated[index].qty > 1) {
      updated[index].qty--;
      setCart(updated);
    }
  };

  // Remove item
  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
  };

  // Calculate total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // Place order
  const placeOrder = () => {
    localStorage.removeItem("cartItems");
    navigate("/order-success");
  };

  return (
    <div className="checkout-page">
      <div className="checkout-card">
        <h2>Checkout</h2>

        {/* ORDER ITEMS */}
        <div className="order-summary">
          {cart.map((item, index) => (
            <div className="order-item" key={index}>
              <div>
                <strong>{item.name}</strong>
                <div className="qty-controls">
                  <button onClick={() => decreaseQty(index)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increaseQty(index)}>+</button>
                </div>
              </div>

              <div className="price-block">
                ₹{item.price * item.qty}
                <span
                  className="remove"
                  onClick={() => removeItem(index)}
                >
                  ✖
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* TOTAL */}
        <div className="order-total">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        {/* CUSTOMER DETAILS */}
        <div className="checkout-form">
          <label>Full Name</label>
          <input placeholder="Enter your name" />

          <label>Address</label>
          <input placeholder="Enter delivery address" />

          <label>Payment Method</label>
          <select>
            <option>UPI</option>
            <option>Card</option>
            <option>Net Banking</option>
            <option>Cash on Delivery</option>
          </select>
        </div>

        <button className="place-order-btn" onClick={placeOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Checkout;
