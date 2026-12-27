import { Heart, Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router";
import ProductCard from "../components/ProductCard";
import { products as p } from "../data/products";
import { useProduct } from "../context/productContext";
import {
  getAllProduct,
  getProductsbyCategory,
  getProductsById,
} from "../services/productApi";
import {Loading} from '../components/Loading'

const categories = [
  { label: "All", to: "/shop", count: 8 },
  { label: "Mens Watches", to: "/shop/category/mens-watches" },
  { label: "Tablets", to: "/shop/category/tablets"},
  { label: "Vehicles", to: "/shop/category/vehicle"},
];

export default function Products() {
  const [maxPrice, setMaxPrice] = useState(400);

  const { products, setProducts } = useProduct();
  const [loading, setLoading] = useState(false);

  const { category } = useParams();

  useEffect(() => {
    try {
      setLoading(true);
      const fetchProducts = async () => {
        const allPro = category
          ? await getProductsbyCategory(category)
          : await getAllProduct();
        setProducts(allPro);
      };
      fetchProducts();
    } catch (err) {
      console.log(err);
    }finally{
      setLoading(false)
    }
  }, [category]);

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
            {loading?<Loading />:
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
