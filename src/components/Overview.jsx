import {Link} from 'react-router'
import { ArrowUpRight, ShoppingBag, Heart } from 'lucide-react';

const cards = [
  {
    to: "/cart",
    title: "Your shopping bag",
    text: "See what's waiting for you.",
    Icon: ShoppingBag,
  },
  {
    to: "/account/saved",
    title: "Your saved finds",
    text: "Keep the good things close.",
    Icon: Heart,
  },
];

function Overview() {

  return (
    <section className="account-main">
      <div className="account-welcome">
        <span className="eyebrow">YOUR SHOPSPHERE</span>
        <h2>Good to have you here.</h2>
        <p>Your next favourite thing is only a browse away.</p>
        <Link to="/shop" className="text-link">
          Explore the collection ↗
        </Link>
      </div>

      <div className="account-cards">
        {cards.map(({ to, title, text, Icon }) => (
          <Link key={title} to={to}>
            <Icon size={22} />
            <b>{title}</b>
            <span>{text}</span>
            <ArrowUpRight size={17} />
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Overview;
