
import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { NavLink, useParams } from "react-router";
import ProductCard from "../components/ProductCard";
import {
  getAllProduct,
  getProductsbyCategory,
} from "../services/productApi";
import { Loading } from "../components/Loading";
import useDebounce from "../hooks/useDebounce";

const categories = [
  { label: "All", to: "/shop" },
  { label: "Mens Watches", to: "/shop/category/mens-watches" },
  { label: "Tablets", to: "/shop/category/tablets" },
  { label: "Groceries", to: "/shop/category/groceries" },
];

export default function Products() {
  const [maxPrice, setMaxPrice] = useState(10000);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const { category } = useParams();
  
  const debouncedSearch = useDebounce(search, 400);
  
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [category]);

  
  useEffect(() => {
    let ignore = false;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = category
          ? await getProductsbyCategory(category)
          : await getAllProduct();

        if (!ignore) {
          setProducts(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Something went wrong");
          setProducts([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, [category]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const query = debouncedSearch.toLowerCase().trim();

      result = result.filter((product) =>
        [
          product.title,
          product.brand,
          product.description,
          product.category,
        ]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(query))
      );
    }

    result = result.filter((product) => {
      const discountedPrice =
        product.price -
        (product.discountPercentage * product.price) / 100;

      return discountedPrice <= Number(maxPrice);
    });

    switch (sort) {
      case "low-high":
        result.sort((a, b) => (a.price - a.price * a.discountPercentage/100) - (b.price - b.price * b.discountPercentage/100));
        break;

      case "high-low":
        result.sort((a, b) => (b.price - b.price * b.discountPercentage/100) - (a.price - a.price * a.discountPercentage/100));
        break;

      case "top-rated":
        result.sort((a, b) => b.rating - a.rating);
        break;

      default:
        break;
    }

    return result;
  }, [products, debouncedSearch, maxPrice, sort]);

  const clearFilters = () => {
    setSearch("");
    setMaxPrice(10000);
    setSort("featured");
  };

  return (
    <div className="catalog-page">
      <div className="catalog-banner">
        <span className="eyebrow">
          THE SHOP / {category || "ALL"}
        </span>

        <h1>
          Things you'll <em>love.</em>
        </h1>

        <p>
          Thoughtful pieces for your everyday, all in one place.
        </p>
      </div>

      <div className="catalog-layout">
        <aside className="filters">
          <div className="filter-heading">
            <b>Filter &amp; find</b>
            <SlidersHorizontal size={20} />
          </div>
          <label className="filter-label">
            Search
          </label>

          <div className="filter-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="What are you after?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <label className="filter-label">
            Categories
          </label>

          <div className="category-filters">
            {categories.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end
              >
                {label}
              </NavLink>
            ))}
          </div>

          <label className="filter-label">
            Maximum price
            <b>${Number(maxPrice).toLocaleString()}</b>
          </label>

          <input
            className="range"
            type="range"
            min="4"
            max="10000"
            step="10"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />

          <button
            className="clear-filters"
            onClick={clearFilters}
          >
            × Clear filters
          </button>
        </aside>

        <section className="catalog-results">
          <div className="results-top">
            <span>
              <b>{filteredProducts.length} pieces</b>
              {" "}to make your day
            </span>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">
                Sort: Featured
              </option>

              <option value="low-high">
                Price: Low to high
              </option>

              <option value="high-low">
                Price: High to low
              </option>

              <option value="top-rated">
                Top rated
              </option>
            </select>
          </div>

          <div className="product-grid">
            {loading ? (
              <Loading />
            ) : error ? (
              <div className="error-message">
                {error}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="empty-message">
                <h3>No products found</h3>
                <p>
                  Try changing your search or filters.
                </p>

                <button
                  className="clear-filters"
                  onClick={clearFilters}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
