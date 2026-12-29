// components/ProductCard.jsx
import { Link, useNavigate } from "react-router";
import { Heart } from "lucide-react";
import { useCart } from "../context/cartContext";
import { useAuth } from "../context/authContext";

export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  const navigate = useNavigate();

  const { isAuthenticated } = useAuth();

  const handleCartAdd = (item) => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }

    dispatch({
      type: "ADD_CART",
      payload: item,
    });

    navigate("/cart");
  };

  const {
    id,
    title,
    category,
    price,
    discountPercentage,
    rating,
    tag,
    images,
  } = product;
  const url = `/shop/product/${id}`;
  const newPrice = price - (discountPercentage * price) / 100;

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={url}>
          <img src={images[0]} alt={title} />
        </Link>
        {tag && <span className="product-tag">{tag}</span>}
        <button type="button" className="save-btn" aria-label="Save">
          <Heart size={18} />
        </button>
        <button
          type="button"
          className="quick-add"
          onClick={() =>
            handleCartAdd({
              id: id,
              title: title,
              price: newPrice,
              image: images[0],
              quantity: 1,
            })
          }
        >
          + Quick add
        </button>
      </div>
      <div className="product-info">
        <div className="product-meta">
          <span>{category.toUpperCase()}</span>
          <span className="rating">★ {rating}</span>
        </div>
        <Link to={url} className="product-name">
          {title}
        </Link>
        <div className="price-line">
          <b>${newPrice.toFixed(2)}</b>
          <del>${price.toFixed(2)}</del>
        </div>
      </div>
    </article>
  );
}
