
import { Link } from "react-router";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/wishlistContext";

export default function SavedItems() {
  const { wishlist } = useWishlist()

  if (wishlist.length === 0) {
    return (
      <div className="empty-state">
        <h2>Nothing saved yet.</h2>
        <p>Tap the heart on a product to keep it here.</p>
        <Link to="/shop" className="btn btn-dark">Browse the shop</Link>
      </div>
    );
  }

  return (
    <div className="product-grid min-[951px]:grid-cols-3!">
      {wishlist.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}