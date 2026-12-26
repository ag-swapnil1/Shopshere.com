import { Link } from "react-router";

// Sample data: replace with orders from your backend
const orders = [
  { id: "SS-1042", date: "18 Dec 2026", items: "Studio Wireless Headphones", total: 89.99, status: "Delivered" },
  { id: "SS-1057", date: "22 Dec 2026", items: "Ceramic Pour-over Set, Desk Lamp", total: 100, status: "Shipped" },
  { id: "SS-1063", date: "25 Dec 2026", items: "Linen Weekend Shirt", total: 48, status: "Processing" },
];

export default function Orders() {
  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <h2>No orders yet.</h2>
        <p>Your orders will show up here.</p>
        <Link to="/shop" className="btn btn-dark">Start shopping</Link>
      </div>
    );
  }

  return (
    <div className="admin-table-wrap">
      <div className="admin-table-heading">
        <h2>Your <em>orders</em></h2>
      </div>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ORDER</th><th>DATE</th><th>ITEMS</th><th>TOTAL</th><th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>#{o.id}</td>
              <td>{o.date}</td>
              <td>{o.items}</td>
              <td>${o.total.toFixed(2)}</td>
              <td>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}