import { Link, NavLink, useParams } from "react-router";
import {
  UserRound, Package, Heart,
  LogOut, ShoppingBag, ArrowUpRight, Mail
} from "lucide-react";
import Overview from "../components/Overview";
import Orders from "../components/Orders";
import SavedItems from "../components/SavedItems";
import Contact from "../components/ContactUs";


const links = [
  { to: "/account", label: "Overview", Icon: UserRound },
  { to: "/account/orders", label: "Orders", Icon: Package },
  { to: "/account/saved", label: "Saved items", Icon: Heart },
  { to: "/account/contact", label: "Contact us", Icon: Mail }
];

const cards = [
  { to: "/cart", title: "Your shopping bag", text: "See what's waiting for you.", Icon: ShoppingBag },
  { to: "/account/saved", title: "Your saved finds", text: "Keep the good things close.", Icon: Heart },
];

export default function Account({ user = { name: "Alex", email: "alex@example.com" } }) {

  const tab = useParams()


  return (
    <div className="account-page">
      <div className="page-intro">
        <span className="eyebrow">YOUR LITTLE CORNER</span>
        <h1>Hello, <em>{user.name}.</em></h1>
        <p>Everything you need, all in one place.</p>
      </div>

      <div className="account-layout">
        <aside className="account-side">
          <div className="account-avatar">{user.name[0]}</div>
          <b>{user.name}</b>
          <small>{user.email}</small>

          <nav className="account-links">
            {links.map(({ to, label, Icon }) => (
              <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? "selected" : "")}>
                <Icon size={17} /> {label}
              </NavLink>
            ))}
          </nav>

          <Link to="/" className="logout-btn">
            <LogOut size={16} /> Sign out
          </Link>
        </aside>

        {(tab.menu === "orders"?<Orders />
        :(tab.menu === "saved"?<SavedItems />:(tab.menu === "contact"?<Contact />:<Overview />)))}
      </div>
    </div>
  );
}