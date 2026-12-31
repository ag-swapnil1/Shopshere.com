
import { Link, Navigate } from "react-router";
import { useState } from "react";
import { Banknote, Smartphone, CheckCircle } from "lucide-react";
import { useCart } from "../context/cartContext";
import locationData from "../data/locationData";
import { useOrder } from "../context/orderContext";
import { checkoutSchema } from "../validate/zodvalid";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function Checkout() {
  const { cart, dispatch } = useCart();
  const { ordersDispatch } = useOrder();

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState("");
  const [placedPaymentMethod, setPlacedPaymentMethod] = useState("cod");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      address: "",
      country: "India",
      state: "",
      city: "",
      postalCode: "",
      upiId: "",
      paymentMethod: "cod",
    },
  });

  const paymentMethod = watch("paymentMethod");
  const selectedCountry = watch("country");
  const selectedState = watch("state");

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 40 ? 0 : 8;
  const total = subtotal + shipping;

  const availableStates = Object.keys(
    locationData[selectedCountry] || {}
  );

  const availableCities =
    locationData[selectedCountry]?.[selectedState] || [];

  const handleOrder = (data) => {
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 5);

    const newOrder = {
      id: crypto.randomUUID(),

      items: [...cart],

      customer: {
        name: `${data.firstName} ${data.lastName}`.trim(),
        email: data.email,

        address: [
          data.address,
          data.city,
          data.state,
          data.country,
          data.postalCode,
        ]
          .filter(Boolean)
          .join(", "),
      },

      payment: {
        method: data.paymentMethod,
        upiId:
          data.paymentMethod === "upi" ? data.upiId : null,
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
    setPlacedPaymentMethod(data.paymentMethod);

    dispatch({ type: "CLEAR_CART" });

    setOrderPlaced(true);
  };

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
            {placedPaymentMethod === "cod"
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
        <form
          className="checkout-form"
          onSubmit={handleSubmit(handleOrder)}
        >
          <h2>Delivery details</h2>

          <div className="form-grid">
            <label>
              First name
              <input
                type="text"
                placeholder="First name"
                {...register("firstName")}
              />
              {errors.firstName && (
                <small className="form-error">
                  {errors.firstName.message}
                </small>
              )}
            </label>

            <label>
              Last name
              <input
                type="text"
                placeholder="Last name"
                {...register("lastName")}
              />
              {errors.lastName && (
                <small className="form-error">
                  {errors.lastName.message}
                </small>
              )}
            </label>

            <label className="span-2">
              Email address
              <input
                type="email"
                placeholder="Email address"
                {...register("email")}
              />
              {errors.email && (
                <small className="form-error">
                  {errors.email.message}
                </small>
              )}
            </label>

            <label className="span-2">
              Street address
              <input
                type="text"
                placeholder="Street address"
                {...register("address")}
              />
              {errors.address && (
                <small className="form-error">
                  {errors.address.message}
                </small>
              )}
            </label>

            <label className="span-2">
              Country
              <select
                {...register("country", {
                  onChange: () => {
                    setValue("state", "");
                    setValue("city", "");
                  },
                })}
              >
                {Object.keys(locationData).map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>

              {errors.country && (
                <small className="form-error">
                  {errors.country.message}
                </small>
              )}
            </label>

            <label>
              State / Region
              <select
                {...register("state", {
                  onChange: () => {
                    setValue("city", "");
                  },
                })}
              >
                <option value="">Select State</option>

                {availableStates.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>

              {errors.state && (
                <small className="form-error">
                  {errors.state.message}
                </small>
              )}
            </label>

            <label>
              City
              <select {...register("city")}>
                <option value="">Select City</option>

                {availableCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>

              {errors.city && (
                <small className="form-error">
                  {errors.city.message}
                </small>
              )}
            </label>

            <label className="span-2">
              Postal code
              <input
                type="text"
                inputMode="numeric"
                placeholder="6-digit PIN code"
                {...register("postalCode")}
              />

              {errors.postalCode && (
                <small className="form-error">
                  {errors.postalCode.message}
                </small>
              )}
            </label>
          </div>

          <h2 className="payment-heading">
            Payment method
          </h2>

          <div className="payment-options">
            <button
              type="button"
              className={`payment-option ${
                paymentMethod === "cod" ? "selected" : ""
              }`}
              aria-pressed={paymentMethod === "cod"}
              onClick={() =>
                setValue("paymentMethod", "cod", {
                  shouldValidate: true,
                })
              }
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

            <button
              type="button"
              className={`payment-option ${
                paymentMethod === "upi" ? "selected" : ""
              }`}
              aria-pressed={paymentMethod === "upi"}
              onClick={() =>
                setValue("paymentMethod", "upi", {
                  shouldValidate: true,
                })
              }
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

          {paymentMethod === "upi" && (
            <div className="upi-details">
              <label>
                UPI ID
                <input
                  type="text"
                  placeholder="example@upi"
                  {...register("upiId")}
                />

                {errors.upiId && (
                  <small className="form-error">
                    {errors.upiId.message}
                  </small>
                )}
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
            disabled={isSubmitting}
            className="btn btn-dark checkout-submit"
          >
            {isSubmitting
              ? "Order Processing..."
              : "Place demo order →"}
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
