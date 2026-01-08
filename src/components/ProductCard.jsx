import { useNavigate } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  const navigate = useNavigate();

  const buyNow = () => {
    // 1. Create cart with single product
    const singleItemCart = [product];

    // 2. Save to localStorage
    localStorage.setItem("cartItems", JSON.stringify(singleItemCart));

    // 3. Go to checkout
    navigate("/checkout");
  };

  return (
    <div className="card">
      <img src={product.img} alt={product.name} />

      <div className="card-info">
        <span className="category">{product.cat}</span>
        <h3>{product.name}</h3>
        <div className="price">₹{product.price}</div>
      </div>

      <div className="btn-group">
        <button
          className="btn btn-add"
          onClick={() => addToCart(product)}
        >
          Add
        </button>

        <button
          className="btn btn-buy"
          onClick={buyNow}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
