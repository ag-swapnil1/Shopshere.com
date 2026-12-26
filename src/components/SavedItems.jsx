import { useState } from "react";
import { Link } from "react-router";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function SavedItems() {
  // Sample saved ids
  const [savedIds, setSavedIds] = useState([1, 3, 5]);
  const saved = products.filter((p) => savedIds.includes(p.id));

  const remove = (id) => setSavedIds((ids) => ids.filter((x) => x !== id));

  if (saved.length === 0) {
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
      {saved.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          saved
          onToggleSave={() => remove(product.id)}
        />
      ))}
    </div>
  );
}