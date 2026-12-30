
import { Link } from "react-router";
import { useOrder } from "../context/orderContext";
import { Package, ShoppingBag } from "lucide-react";

export default function Orders() {
  const { orders } = useOrder();

  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <ShoppingBag size={50} />

        <h2>No orders yet.</h2>

        <p>Your orders will show up here.</p>

        <Link to="/shop" className="btn btn-dark">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="admin-table-wrap">
      <div className="admin-table-heading">
        <h2>
          Your <em>orders</em>
        </h2>

        <p>{orders.length} orders placed</p>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ORDER</th>
            <th>DATE</th>
            <th>ITEMS</th>
            <th>TOTAL</th>
            <th>STATUS</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>

              <td>
                #{order.id.slice(0, 8)}
              </td>
              <td>
                {new Date(order.orderDate).toLocaleDateString(
                  "en-IN",
                  {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }
                )}
              </td>

              <td>
                {order.items.map((item) => (
                  <div key={item.id}>
                    {item.title} × {item.quantity}
                  </div>
                ))}
              </td>

              <td>
                ${order.total.toFixed(2)}
              </td>

              <td>
                <span className={`status-badge ${order.status}`}>
                  {order.status}
                </span>
              </td>

              <td>
                <Link to={`/orders`}>
                  View details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
