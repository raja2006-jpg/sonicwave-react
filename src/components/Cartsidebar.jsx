import { useNavigate } from "react-router-dom";

function CartSidebar({ cart, show, setShow,  }) {
  const nav = useNavigate();
  const total = cart.reduce((s, c) => s + c.price, 0);

  const checkout = () => {
    localStorage.setItem("cartItems", JSON.stringify(cart));
    nav("/checkout");
  };

  return (
    <div className={`sidebar ${show ? "active" : ""}`}>
      <h2>Your Cart</h2>

      <div style={{ flexGrow: 1 }}>
        {cart.map((c, i) => (
          <div className="cart-item" key={i}>
            <span>{c.name}</span>
            <span>₹{c.price}</span>
          </div>
        ))}
      </div>

      <h3>Total: ₹{total}</h3>

      <button className="btn btn-buy" onClick={checkout}>Proceed</button>
      <button className="btn btn-add" onClick={() => setShow(false)}>Close</button>
    </div>
  );
}

export default CartSidebar;
