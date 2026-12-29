import { NavLink, useNavigate, useParams } from "react-router";
import {
  UserRound,
  Package,
  Heart,
  LogOut,
  Mail,
} from "lucide-react";
import Overview from "../components/Overview";
import Orders from "../components/Orders";
import SavedItems from "../components/SavedItems";
import Contact from "../components/ContactUs";
import { useAuth } from "../context/authContext";
import { useCart } from "../context/cartContext";
import { useWishlist } from "../context/wishlistContext";

const links = [
  { to: "/account", label: "Overview", Icon: UserRound },
  { to: "/account/orders", label: "Orders", Icon: Package },
  { to: "/account/saved", label: "Saved items", Icon: Heart },
  { to: "/account/contact", label: "Contact us", Icon: Mail },
];

export default function Account() {

  const { user, logout } = useAuth();
  const { dispatch } = useCart();
  const { wishlistDispatch } = useWishlist();

  const navigate = useNavigate();

  const tab = useParams();

  const handleLogout = () => {
    dispatch({type:"CLEAR_CART"})
    wishlistDispatch({type:"CLEAR_WISHLIST"})
    logout();
    navigate("/");
  };

  return (
    <div className="account-page">
      <div className="page-intro">
        <span className="eyebrow">YOUR LITTLE CORNER</span>
        <h1>
          Hello, <em>{user?.firstName} {user?.maidenName} {user?.lastName}.</em>
        </h1>
        <p>Everything you need, all in one place.</p>
      </div>

      <div className="account-layout">
        <aside className="account-side">
          <div className="account-avatar">{user?.firstName[0]}</div>
          <b>{user?.firstName} {user?.maidenName} {user?.lastName}</b>
          <small>{user?.email}</small>

          <nav className="account-links">
            {links.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                end
                className={({ isActive }) => (isActive ? "selected" : "")}
              >
                <Icon size={17} /> {label}
              </NavLink>
            ))}
          </nav>

          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={16} /> Sign out
          </button>
        </aside>

        {tab.menu === "orders" ? (
          <Orders />
        ) : tab.menu === "saved" ? (
          <SavedItems />
        ) : tab.menu === "contact" ? (
          <Contact />
        ) : (
          <Overview />
        )}
      </div>
    </div>
  );
}
