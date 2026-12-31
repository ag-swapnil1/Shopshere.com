import { Link, useParams, useNavigate } from "react-router";
import { Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { getProductsById } from "../services/productApi";
import { Loading } from "../components/Loading";
import { useCart } from "../context/cartContext";
import { useAuth } from "../context/authContext";
import { useWishlist } from "../context/wishlistContext";
import { VscHeartFilled } from "react-icons/vsc";
import { CiHeart } from "react-icons/ci";

export default function ProductDetails() {
  const { id } = useParams();
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState();
  const [loading, setLoading] = useState(false);
  const { wishlist, wishlistDispatch } = useWishlist();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [id]);

  useEffect(() => {
    const fetchPro = async () => {
      try {
        setError(null);
        setLoading(true);
        setQuantity(1);
        const product = await getProductsById(id);
        setProduct(product);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchPro();
  }, [id]);

  const {
    category,
    price,
    discountPercentage,
    title,
    description,
    stock,
    thumbnail,
    rating,
    tags,
    images,
    reviews,
  } = product || {};
  const availabilityStatus = stock>0;

  const increament = () => {
    if (quantity === stock) return;
    setQuantity((prev) => prev + 1);
  };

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

  const decreament = () => {
    if (quantity === 1) return;
    setQuantity((prev) => prev - 1);
  };

  const inWishlist = wishlist.some((item) => item.id === Number(id));

  const handleWishlistBtn = () => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }

    wishlistDispatch({
      type: inWishlist ? "REMOVE_WISHLIST" : "ADD_WISHLIST",

      payload: inWishlist ? Number(id) : product,
    });
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="detail-page">
      <Link className="back-link" to="/shop">
        ← Back to the collection
      </Link>
      <div className="detail-layout">
        <div className="detail-image">
          <img src={images?.[0] || thumbnail} alt={title || "Product"} />
          <span className="image-index">SHOPSPHERE / OBJECT NO. {id}</span>
        </div>
        <div className="detail-info">
          <span className="eyebrow">
            {tags?.[0]?.toUpperCase() || category?.toUpperCase()} |{" "}
            {tags?.[1]?.toUpperCase() || category?.toUpperCase()}
          </span>
          <h1>{title}</h1>
          <div className="detail-rating">
            {"★".repeat(Math.round(rating || 0))}
            <span>
              {rating && rating.toFixed(1)} · {reviews && reviews.length}{" "}
              reviews
            </span>
          </div>
          <div className="detail-price">
            ${(price - (discountPercentage * price) / 100).toFixed(2)}{" "}
            <del>${price}</del>
          </div>
          <p className="detail-description">{description}</p>
          <div className="detail-rule" />
          <div className="quantity-row">
            <b>Quantity</b>
            <div className="quantity-control">
              <button onClick={decreament}>-</button>
              <span>{quantity}</span>
              <button onClick={increament}>+</button>
            </div>
          </div>
          <div className="detail-actions">
            <button
              className="btn btn-dark add-btn"
              disabled = {availabilityStatus?false:true}
              onClick={() =>
                handleCartAdd({
                  id: Number(id),
                  title: title,
                  price: price - (discountPercentage * price) / 100,
                  image: images[0],
                  quantity: quantity,
                })
              }
            >
              {availabilityStatus
                ? "Add to bag — $" +
                  (
                    (price - (discountPercentage * price) / 100) *
                    quantity
                  ).toFixed(2)
                : "Not In Stock"}
            </button>
            <button
              className="wish-detail"
              aria-label="Save"
              onClick={handleWishlistBtn}
            >
              {!inWishlist ? (
                <CiHeart size={20} />
              ) : (
                <VscHeartFilled size={20} />
              )}
            </button>
          </div>
          <div className="detail-perks">
            <div>
              <Truck size={18} />
              <span>
                <b>Free shipping</b>
                <small>On orders over $40</small>
              </span>
            </div>
            <div>
              <ShieldCheck size={18} />
              <span>
                <b>Thoughtfully selected</b>
                <small>Quality you can count on</small>
              </span>
            </div>
            <div>
              <RotateCcw size={18} />
              <span>
                <b>Easy returns</b>
                <small>30 days, no pressure</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
