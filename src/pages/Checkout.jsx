
import { Link, Navigate } from "react-router";
import { useCart } from "../context/cartContext";

export default function Checkout() {

  const { cart, dispatch } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 40 ? 0 : 8;

  const total = subtotal + shipping;

  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const handleOrder = (e) => {
    e.preventDefault();

    alert("Your demo order has been placed!");

    dispatch({ type: "CLEAR_CART" });
  };

  return (
    <div className="checkout-page">

      <Link className="back-link" to="/cart">
        ← Back to bag
      </Link>

      <div className="page-intro">
        <span className="eyebrow">ALMOST YOURS</span>
        <h1>
          Make it <em>official.</em>
        </h1>
        <p>Just a few details and you're all set.</p>
      </div>

      <div className="checkout-layout">

        <form className="checkout-form" onSubmit={handleOrder}>

          <h2>Delivery details</h2>

          <div className="form-grid">

            <label>
              First name
              <input type="text" placeholder="First name" required />
            </label>

            <label>
              Last name
              <input type="text" placeholder="Last name" required />
            </label>

            <label className="span-2">
              Email address
              <input type="email" placeholder="Email address" required />
            </label>

            <label className="span-2">
              Street address
              <input type="text" placeholder="Street address" required />
            </label>

            <label>
              City
              <input type="text" placeholder="City" required />
            </label>

            <label>
              Postal code
              <input type="text" placeholder="Postal code" required />
            </label>

            <label className="span-2">
              Country
              <select required defaultValue="India">
                <option value="India">India</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
              </select>
            </label>

          </div>

          <h2 className="payment-heading">Payment</h2>

          <div className="payment-placeholder">
            <span>Demo checkout</span>
            <small>
              No real payment will be collected. Connect a payment
              provider in a backend project.
            </small>
          </div>

          <button
            type="submit"
            className="btn btn-dark checkout-submit"
          >
            Place demo order →
          </button>

        </form>
        <aside className="order-summary">

          <span className="eyebrow">YOUR PICKS</span>
          <h2>Order summary</h2>

          {cart.map((item) => (
            <div className="checkout-product" key={item.id}>

              <img src={item.image} alt={item.title} />

              <span>
                {item.title} × {item.quantity}
              </span>

              <b>
                ${(item.price * item.quantity).toFixed(2)}
              </b>

            </div>
          ))}

          <div>
            <span>Subtotal</span>
            <b>${subtotal.toFixed(2)}</b>
          </div>

          <div>
            <span>Shipping</span>
            <b>{shipping === 0 ? "Free" : `$${shipping}`}</b>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <b>${total.toFixed(2)}</b>
          </div>

        </aside>

      </div>
    </div>
  );
}
