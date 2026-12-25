import { NavLink, Link } from "react-router";
import { Search, UserRound, ShoppingBag } from "lucide-react";

export default function Header() {
  return (
    <>
      <div className="announcement">
        A little something extra — free shipping on orders over $75 ↗
      </div>
      <header className="site-header">
        <div className="nav-wrap">
          <button className="icon-btn mobile-menu" aria-label="Menu"></button>
          <Link to="/" className="brand">
            <span className="brand-mark">s</span>shop<span>sphere</span>
          </Link>
          <nav className="main-nav">
            <Link to="/shop">Shop all</Link>
            <Link to="/shop/fashion">Fashion</Link>
            <Link to="/shop/living">Home &amp; living</Link>
            <Link to="/shop/tech">Tech</Link>
          </nav>
          <div className="search-box">
            <Search size={20} />
            <input placeholder="Search for anything..." />
            <kbd>↵</kbd>
          </div>
          <div className="nav-actions">
            <Link
              to="/account"
              className="icon-btn account-btn"
              aria-label="Account"
            >
              <UserRound size={20} />
            </Link>
            <Link to="/cart" className="icon-btn bag-btn" aria-label="Bag">
              <ShoppingBag size={20} />
              <i>2</i>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
