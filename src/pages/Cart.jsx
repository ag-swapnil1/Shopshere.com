import { Link } from "react-router";
import { Trash2 } from "lucide-react";
import { useCart } from "../context/cartContext";
import { useEffect } from "react";

export default function Cart() {
  const { cart, dispatch } = useCart();

  useEffect(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, [cart]);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = subtotal > 40 ? 0 : 8;

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-state">
          <h2>Your bag is empty.</h2>
          <p>Find something you like.</p>
          <Link to="/shop" className="btn btn-dark">
            Browse the shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="page-intro">
        <span className="eyebrow">YOUR LITTLE COLLECTION</span>
        <h1>
          Shopping <em>bag.</em>
        </h1>
        <p>
          {cart.length} different {cart.length === 1 ? "item" : "items"} — good
          choices.
        </p>
      </div>

      <div className="cart-layout">
        <section className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />
              <div className="cart-item-info">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <b>${item.price.toFixed(2)}</b>
                <div className="quantity-control">
                  <button
                    onClick={() =>
                      dispatch({
                        type: "DEC_QTY",
                        payload: item,
                      })
                    }
                    aria-label="Decrease"
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() =>
                      dispatch({
                        type: "INC_QTY",
                        payload: item,
                      })
                    }
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                className="remove-btn"
                onClick={() =>
                  dispatch({
                    type: "REMOVE_CART",
                    payload: item,
                  })
                }
                aria-label="Remove"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </section>

        <aside className="order-summary">
          <span className="eyebrow">THE NUMBERS</span>
          <h2>Order summary</h2>
          <div>
            <span>Subtotal</span>
            <b>${subtotal.toFixed(2)}</b>
          </div>
          <div>
            <span>Shipping</span>
            <b>{shipping ? `$${shipping.toFixed(2)}` : "Free"}</b>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <b>${(subtotal + shipping).toFixed(2)}</b>
          </div>
          {!shipping && <p>Lovely — your shipping is on us.</p>}
          <Link to="/checkout" className="btn btn-dark checkout-btn">
            Continue to checkout →
          </Link>
          <Link to="/shop" className="continue-link">
            ← Keep exploring
          </Link>
        </aside>
      </div>
    </div>
  );
}
