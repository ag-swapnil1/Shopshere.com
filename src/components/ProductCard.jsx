/* eslint-disable no-unused-vars */
// components/ProductCard.jsx
import { Link, useNavigate } from "react-router";
import { useCart } from "../context/cartContext";
import { useAuth } from "../context/authContext";
import { useWishlist } from "../context/wishlistContext";
import { VscHeartFilled } from "react-icons/vsc";
import { CiHeart } from "react-icons/ci";

export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  const navigate = useNavigate();
  const { wishlist, wishlistDispatch } = useWishlist();

  const { isAuthenticated } = useAuth();

  const {
    id,
    title,
    category,
    price,
    discountPercentage,
    rating,
    tag,
    images,
    stock
  } = product;
  const availabilityStatus = stock>0;
  const url = `/shop/product/${id}`;
  const newPrice = price - (discountPercentage * price) / 100;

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

  const inWishlist = wishlist.some((item) => item.id === id);

  const handleWishlistBtn = () => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }

    wishlistDispatch({
      type: inWishlist ? "REMOVE_WISHLIST" : "ADD_WISHLIST",

      payload: inWishlist ? id : product,
    });
  };

  if(!availabilityStatus) return

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={url}>
          <img src={images[0]} alt={title} />
        </Link>
        {tag && <span className="product-tag">{tag}</span>}
        <button
          type="button"
          className="save-btn"
          aria-label="Save"
          onClick={handleWishlistBtn}
        >
          {!inWishlist ? <CiHeart size={20} /> : <VscHeartFilled size={20} />}
        </button>
        <button
          type="button"
          className="quick-add"
          disabled = {availabilityStatus?false:true}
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
