import { Link, useNavigate } from "react-router";
import { ShoppingBag } from "lucide-react";

function PageNotFound() {
  const navigate = useNavigate();

  return (
    <section className="success-page">
      <div className="empty-icon">
        <ShoppingBag size={26} />
      </div>

      <h1>
        This shelf is <em>empty.</em>
      </h1>

      <p>
        We couldn’t find the page you were looking for (error 404). It may have
        moved, or the link might be mistyped.
      </p>

      <div className="hero-actions">
        <Link to="/shop" className="btn btn-dark">
          Browse the shop
        </Link>
        <button type="button" className="btn btn-dark" onClick={() => navigate(-1)}>
          Go back
        </button>
      </div>
    </section>
  );
}

export default PageNotFound;
