import { Link } from "react-router";

export default function Checkout() {
  return (
    <div className="checkout-page">
      <Link className="back-link" to='/cart'>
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
        <div className="checkout-form">
          <h2>Delivery details</h2>
          <div className="form-grid">
            <label>
              First name
              <input type="text" placeholder="First name" />
            </label>
            <label>
              Last name
              <input type="text" placeholder="Last name" />
            </label>
            <label className="span-2">
              Email address
              <input type="email" placeholder="Email address" />
            </label>
            <label className="span-2">
              Street address
              <input type="text" placeholder="Street address" />
            </label>
            <label>
              City
              <input type="text" placeholder="City" />
            </label>
            <label>
              Postal code
              <input type="text" placeholder="Postal code" />
            </label>
            <label className="span-2">
              Country
              <select>
                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
              </select>
            </label>
          </div>
          <h2 className="payment-heading">Payment</h2>
          <div className="payment-placeholder">
            <span>Demo checkout</span>
            <small>
              No real payment will be collected. Connect a payment provider in a
              backend project.
            </small>
          </div>
          <button className="btn btn-dark checkout-submit">
            Place demo order →
          </button>
        </div>
        <aside className="order-summary">
          <span className="eyebrow">YOUR PICKS</span>
          <h2>Order summary</h2>
          <div className="checkout-product">
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85"
              alt=""
            />
            <span>Studio Wireless Headphones × 1</span>
            <b>$89.99</b>
          </div>
          <div className="checkout-product">
            <img
              src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=85"
              alt=""
            />
            <span>Minimal Everyday Backpack × 1</span>
            <b>$64.00</b>
          </div>
          <div>
            <span>Subtotal</span>
            <b>$153.99</b>
          </div>
          <div>
            <span>Shipping</span>
            <b>Free</b>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <b>$153.99</b>
          </div>
        </aside>
      </div>
    </div>
  );
}
