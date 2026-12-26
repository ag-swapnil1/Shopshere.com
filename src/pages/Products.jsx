import { Heart, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const categories = [
  { label: "All", to: "/shop", count: 8 },
  { label: "Fashion", to: "/shop/category/fashion", count: 2 },
  { label: "Home", to: "/shop/category/living", count: 2 },
  { label: "Accessories", to: "/shop/category/accessories", count: 2 },
];



export default function Products() {
  const [maxPrice, setMaxPrice] = useState(400);

  return (
    <div className="catalog-page">
      <div className="catalog-banner">
        <span className="eyebrow">THE SHOP / ALL</span>
        <h1>
          Things you'll <em>love.</em>
        </h1>
        <p>Thoughtful pieces for your everyday, all in one place.</p>
      </div>
      <div className="catalog-layout">
        <aside className="filters">
          <div className="filter-heading">
            <b>Filter &amp; find</b>
            <SlidersHorizontal size={20} />
          </div>
          <label className="filter-label">Search</label>
          <div className="filter-search">
            <Search size={18} />
            <input placeholder="What are you after?" />
          </div>
          <label className="filter-label">Categories</label>
          <div className="category-filters">
            {categories.map(({ label, to, count }) => (
              <NavLink key={to} to={to} end>
                {label}
                <span>{count}</span>
              </NavLink>
            ))}
          </div>
          <label className="filter-label">
            Maximum price <b>${maxPrice}</b>
          </label>
          <input
            className="range"
            type="range"
            min="40"
            max="400"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
          <button className="clear-filters">× Clear filters</button>
        </aside>
        <section className="catalog-results">
          <div className="results-top">
            <span>
              <b>8 pieces</b> to make your day
            </span>
            <select>
              <option>Sort: Featured</option>
              <option>Price: Low to high</option>
              <option>Price: High to low</option>
              <option>Top rated</option>
            </select>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
