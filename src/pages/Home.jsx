import { useState } from "react";
import productsData from "../data/products";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import CartSidebar from "../components/Cartsidebar";

function Home() {
  const [products, setProducts] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [active, setActive] = useState("all");

  const filter = (cat) => {
    setActive(cat);
    setProducts(cat === "all" ? productsData : productsData.filter(p => p.cat === cat));
  };

  const addToCart = (p) => {
    setCart([...cart, p]);
    setShowCart(true);
  };

  return (
    <>
      <Navbar cartCount={cart.length} toggleCart={() => setShowCart(!showCart)} />

      <div className="store-header">
        <h1>Premium Audio Collection</h1>
        <p>Powerful sound • Smart tech • Studio quality</p>

        <div className="filters">
          {["all","portable","home","studio","smart"].map(c => (
            <button
              key={c}
              className={`filter-btn ${active === c ? "active" : ""}`}
              onClick={() => filter(c)}
            >
              {c.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <section className="products-container">
        <div className="grid">
          {products.map(p => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </div>
      </section>

      <CartSidebar cart={cart} show={showCart} setShow={setShowCart} setCart={setCart} />
    </>
  );
}

export default Home;
