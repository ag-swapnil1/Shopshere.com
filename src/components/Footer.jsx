
import { Link } from 'react-router';
import {} from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">s</span>shop<span>sphere</span>
          </Link>
          <p>
            Good things, thoughtfully found.
            <br />A better way to shop the everyday.
          </p>
        </div>
        <div>
          <b>Explore</b>
          <Link to="/shop">Shop all</Link>
          <Link to="/shop/category/living">Home &amp; living</Link>
          <Link to="/shop/category/tech">Tech</Link>
        </div>
        <div>
          <b>Help</b>
          <Link to="account">Your account</Link>
          <Link to="cart">Shipping &amp; returns</Link>
          <Link to="auth">Sign in</Link>
        </div>
        <div className="newsletter">
          <b>Get the good stuff</b>
          <p>New finds, thoughtful edits and 10% off your first order.</p>
          <form>
            <input type="email" placeholder="Your email address" />
            <button type="button">↗</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 ShopSphere. Made with ❤.</span>
        <span>Privacy · Terms · Instagram</span>
      </div>
    </footer>
  );
}
