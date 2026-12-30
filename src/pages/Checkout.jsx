
import { Link, Navigate } from "react-router";
import { useState } from "react";
import { Banknote, Smartphone, CheckCircle } from "lucide-react";
import { useCart } from "../context/cartContext";
import locationData from "../data/locationData";
import { useOrder } from "../context/orderContext";

export default function Checkout() {
  const { cart, dispatch } = useCart();
  const { ordersDispatch } = useOrder();

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    country: "India",
    state: "",
    city: "",
    postalCode: "",
    upiId: "",
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 40 ? 0 : 8;
  const total = subtotal + shipping;

  const availableStates = Object.keys(
    locationData[formData.country] || {}
  );

  const availableCities =
    locationData[formData.country]?.[formData.state] || [];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCountryChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      country: e.target.value,
      state: "",
      city: "",
    }));
  };

  const handleStateChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      state: e.target.value,
      city: "",
    }));
  };

  const handleOrder = (e) => {
    e.preventDefault();

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 5);

    const newOrder = {
      id: crypto.randomUUID(),

      items: [...cart],

      customer: {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,

        address: [
          formData.address,
          formData.city,
          formData.state,
          formData.country,
          formData.postalCode,
        ]
          .filter(Boolean)
          .join(", "),
      },

      payment: {
        method: paymentMethod,
        upiId: paymentMethod === "upi" ? formData.upiId : null,
        status: "pending",
      },

      subtotal,
      shipping,
      total,

      orderDate: new Date().toISOString(),
      deliveryDate: deliveryDate.toISOString(),

      status: "processing",
    };

    ordersDispatch({
      type: "ORDER_PLACED",
      payload: newOrder,
    });

    setPlacedOrderId(newOrder.id);

    dispatch({ type: "CLEAR_CART" });

    setOrderPlaced(true);
  };

  // ORDER SUCCESS SCREEN
  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="checkout-success">
          <CheckCircle size={65} />

          <span className="eyebrow">ORDER CONFIRMED</span>

          <h1>
            Thank you for <em>shopping!</em>
          </h1>

          <p>
            Your order has been successfully placed.
            We're getting everything ready for you.
          </p>

          <p>
            <strong>Order ID:</strong> {placedOrderId}
          </p>

          <p>
            <strong>Payment:</strong>{" "}
            {paymentMethod === "cod"
              ? "Cash on Delivery"
              : "UPI"}
          </p>

          <div className="success-actions">
            <Link to="/account/orders" className="btn btn-dark">
              View My Orders
            </Link>

            <Link to="/shop" className="btn">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // EMPTY CART
  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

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
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Last name
              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </label>

            <label className="span-2">
              Email address
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="span-2">
              Street address
              <input
                type="text"
                name="address"
                placeholder="Street address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </label>

            {/* COUNTRY */}

            <label className="span-2">
              Country
              <select
                name="country"
                value={formData.country}
                onChange={handleCountryChange}
                required
              >
                {Object.keys(locationData).map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </label>

            {/* STATE */}

            <label>
              State / Region
              <select
                name="state"
                value={formData.state}
                onChange={handleStateChange}
                required
              >
                <option value="">Select State</option>

                {availableStates.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </label>

            {/* CITY */}

            <label>
              City
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                disabled={!formData.state}
                required
              >
                <option value="">Select City</option>

                {availableCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </label>

            {/* POSTAL CODE */}

            <label className="span-2">
              Postal code
              <input
                type="text"
                name="postalCode"
                placeholder="Postal code"
                value={formData.postalCode}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          {/* PAYMENT */}

          <h2 className="payment-heading">Payment method</h2>

          <div className="payment-options">
            {/* COD */}

            <button
              type="button"
              className={`payment-option ${
                paymentMethod === "cod" ? "selected" : ""
              }`}
              onClick={() => setPaymentMethod("cod")}
            >
              <Banknote size={30} />

              <span>
                <strong>Cash on Delivery</strong>
                <small>Pay when your order arrives</small>
              </span>

              <span className="payment-radio">
                {paymentMethod === "cod" ? "●" : "○"}
              </span>
            </button>

            {/* UPI */}

            <button
              type="button"
              className={`payment-option ${
                paymentMethod === "upi" ? "selected" : ""
              }`}
              onClick={() => setPaymentMethod("upi")}
            >
              <Smartphone size={30} />

              <span>
                <strong>UPI Payment</strong>
                <small>Google Pay, PhonePe, Paytm etc.</small>
              </span>

              <span className="payment-radio">
                {paymentMethod === "upi" ? "●" : "○"}
              </span>
            </button>
          </div>

          {/* UPI DETAILS */}

          {paymentMethod === "upi" && (
            <div className="upi-details">
              <label>
                UPI ID
                <input
                  type="text"
                  name="upiId"
                  placeholder="example@upi"
                  value={formData.upiId}
                  onChange={handleChange}
                  required
                />
              </label>

              <small>
                Demo only. No actual UPI transaction will be processed.
              </small>
            </div>
          )}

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

        {/* ORDER SUMMARY */}

        <aside className="order-summary">
          <span className="eyebrow">YOUR PICKS</span>

          <h2>Order summary</h2>

          {cart.map((item) => (
            <div className="checkout-product" key={item.id}>
              <img src={item.image} alt={item.title} />

              <span>
                {item.title} × {item.quantity}
              </span>

              <b>${(item.price * item.quantity).toFixed(2)}</b>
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
