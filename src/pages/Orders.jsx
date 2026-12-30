
import { Link } from "react-router";
import { useOrder } from "../context/orderContext";
import {
  Package,
  ShoppingBag,
  CalendarDays,
  ArrowRight,
  MapPin,
  CreditCard,
} from "lucide-react";

export default function Orders() {
  const { orders, ordersDispatch } = useOrder();

  const handleCancel = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    console.log(confirmed)

    if (!confirmed) return;

    ordersDispatch({
      type: "CANCEL_ORDER",
      payload: { id },
    });
  };

  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <ShoppingBag size={55} />

        <h2>No orders yet.</h2>

        <p>Your orders will show up here once you make a purchase.</p>

        <Link to="/shop" className="btn btn-dark">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="page-intro">
        <span className="eyebrow">YOUR PURCHASES</span>

        <h1>
          Your <em>orders.</em>
        </h1>

        <p>Track and manage all your purchases in one place.</p>
      </div>

      <div className="orders-header">
        <h2>Order history</h2>

        <span>{orders.length} orders</span>
      </div>

      <div className="orders-list">
        {[...orders].reverse().map((order) => {
          const canCancel =
            order.status !== "cancelled" &&
            order.status !== "delivered" &&
            new Date(order.deliveryDate) > new Date();

          return (
            <article className="order-card" key={order.id}>
              {/* ORDER HEADER */}

              <div className="order-card-header">
                <div>
                  <span className="eyebrow">ORDER ID</span>

                  <h3>#{order.id.slice(0, 8)}</h3>
                </div>

                <span
                  className={`status-badge ${order.status}`}
                >
                  {order.status}
                </span>
              </div>

              {/* ORDER INFO */}

              <div className="order-meta">
                <div>
                  <CalendarDays size={17} />

                  <span>
                    {new Date(order.orderDate).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </span>
                </div>

                <div>
                  <Package size={17} />

                  <span>
                    {order.items.reduce(
                      (sum, item) => sum + item.quantity,
                      0
                    )}{" "}
                    items
                  </span>
                </div>

                <div>
                  <CreditCard size={17} />

                  <span>
                    {order.payment.method.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* PRODUCTS */}

              <div className="order-products">
                {order.items.map((item) => (
                  <div className="order-product" key={item.id}>
                    <img
                      src={item.image}
                      alt={item.title}
                    />

                    <div className="order-product-info">
                      <strong>{item.title}</strong>

                      <small>
                        Quantity: {item.quantity}
                      </small>
                    </div>

                    <b>
                      ${(item.price * item.quantity).toFixed(2)}
                    </b>
                  </div>
                ))}
              </div>

              {/* DELIVERY */}

              <div className="order-delivery">
                <MapPin size={17} />

                <div>
                  <strong>Delivery address</strong>

                  <p>{order.customer.address}</p>

                  <small>
                    Estimated delivery:{" "}
                    {new Date(order.deliveryDate).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </small>
                </div>
              </div>

              {/* ORDER FOOTER */}

              <div className="order-card-footer">
                <div>
                  <span>Total amount</span>

                  <strong>${order.total.toFixed(2)}</strong>
                </div>

                {canCancel && (
                  <button
                    className="cancel-order-btn"
                    onClick={() => handleCancel(order.id)}
                  >
                    Cancel order
                  </button>
                )}

                {order.status === "cancelled" && (
                  <span className="cancelled-text">
                    Order cancelled
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="orders-continue">
        <Link to="/shop">
          Continue shopping <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}
