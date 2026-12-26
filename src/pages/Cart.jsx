import { useState } from "react";
import { Link } from "react-router";
import { Trash2 } from "lucide-react";
import { products } from "../data/products";

export default function Cart() {
  const [items, setItems] = useState(() =>
    products.slice(0, 2).map((p) => ({ ...p, qty: 1 }))
  );

  const changeQty = (id, step) =>
    setItems((list) =>
      list.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + step) } : i))
    );

  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id));

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 75 ? 0 : 8;

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-state">
          <h2>Your bag is empty.</h2>
          <p>Find something you like.</p>
          <Link to="/shop" className="btn btn-dark">Browse the shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="page-intro">
        <span className="eyebrow">YOUR LITTLE COLLECTION</span>
        <h1>Shopping <em>bag.</em></h1>
        <p>{items.length} different {items.length === 1 ? "item" : "items"} — good choices.</p>
      </div>

      <div className="cart-layout">
        <section className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <span>{item.category}</span>
                <h3>{item.name}</h3>
                <b>${item.price.toFixed(2)}</b>
                <div className="quantity-control">
                  <button onClick={() => changeQty(item.id, -1)} aria-label="Decrease">−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => changeQty(item.id, 1)} aria-label="Increase">+</button>
                </div>
              </div>
              <button className="remove-btn" onClick={() => remove(item.id)} aria-label="Remove">
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </section>

        <aside className="order-summary">
          <span className="eyebrow">THE NUMBERS</span>
          <h2>Order summary</h2>
          <div><span>Subtotal</span><b>${subtotal.toFixed(2)}</b></div>
          <div><span>Shipping</span><b>{shipping ? `$${shipping.toFixed(2)}` : "Free"}</b></div>
          <div className="summary-total">
            <span>Total</span><b>${(subtotal + shipping).toFixed(2)}</b>
          </div>
          {!shipping && <p>Lovely — your shipping is on us.</p>}
          <Link to="/checkout" className="btn btn-dark checkout-btn">Continue to checkout →</Link>
          <Link to="/shop" className="continue-link">← Keep exploring</Link>
        </aside>
      </div>
    </div>
  );
}