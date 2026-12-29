import { Link } from "react-router";
import {UserRound, ShoppingBag, Moon, Sun, Heart } from "lucide-react";
import { useTheme } from "../context/themeContext";
import { useCart } from "../context/cartContext";
import { useWishlist } from '../context/wishlistContext'

export default function Header() {

  const { theme, toggleTheme } = useTheme();
  const { cart } = useCart()
  const { wishlist } = useWishlist()

  const totalQty = cart.reduce(
    (sum, item) => sum +  item.quantity,
    0,
  );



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
            <Link to="/shop/category/mens-shirts">Mens Shirts</Link>
            <Link to="/shop/category/womens-bags">Womens Bags</Link>
            <Link to="/shop/category/sunglasses">Sunglasses</Link>
          </nav>
          <div className="nav-actions">
            <button onClick={toggleTheme}
            className="icon-btn"
            aria-label="Toggle theme">
              {theme === "light" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <Link to="/cart" className="icon-btn bag-btn" aria-label="Bag">
              <ShoppingBag size={20} />
              <i>{totalQty}</i>
            </Link>
            <Link to='/account/saved' className="icon-btn bag-btn" aria-label="Saved">
              <Heart size={20}/>
              <i>{wishlist.length}</i>
            </Link>
            <Link
              to="/account"
              className="icon-btn account-btn"
              aria-label="Account"
            >
              <UserRound size={20} />
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
