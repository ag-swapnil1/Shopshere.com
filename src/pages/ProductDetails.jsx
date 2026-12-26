import { Link } from "react-router";
import { Heart, Truck, ShieldCheck, RotateCcw } from "lucide-react";

export default function ProductDetails() {
  return (
    <div className="detail-page">
      <Link className="back-link" to="/shop">
        ← Back to the collection
      </Link>
      <div className="detail-layout">
        <div className="detail-image">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85"
            alt="Studio Wireless Headphones"
          />
          <span className="image-index">SHOPSPHERE / OBJECT NO. 001</span>
        </div>
        <div className="detail-info">
          <span className="eyebrow">Electronics — THE EVERYDAY EDIT</span>
          <h1>Studio Wireless Headphones</h1>
          <div className="detail-rating">
            ★★★★★ <span>4.8 · 1284 reviews</span>
          </div>
          <div className="detail-price">
            $89.99 <del>$119.99</del>
          </div>
          <p className="detail-description">
            A thoughtful everyday essential, chosen for its considered details,
            lasting quality and effortless feel. Designed to fit right into your
            life — and stay there.
          </p>
          <div className="detail-rule" />
          <div className="quantity-row">
            <b>Quantity</b>
            <div className="quantity-control">
              <button>−</button>
              <span>1</span>
              <button>+</button>
            </div>
          </div>
          <div className="detail-actions">
            <Link className="btn btn-dark add-btn" to="/cart">
              Add to bag — $89.99
            </Link>
            <button className="wish-detail" aria-label="Save">
              <Heart size={22} />
            </button>
          </div>
          <div className="detail-perks">
            <div>
              <Truck size={18} />
              <span>
                <b>Free shipping</b>
                <small>On orders over $75</small>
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
      <section className="section related">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOU MIGHT ALSO LIKE</span>
            <h2>
              More good <em>finds.</em>
            </h2>
          </div>
        </div>
        <div className="product-grid">
          <article className="product-card">
            <div className="product-image-wrap">
              <Link to="/shop/product/2">
                <img
                  src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=85"
                  alt="Minimal Everyday Backpack"
                />
              </Link>
              <span className="product-tag">Popular</span>
              <button className="save-btn" aria-label="Save">
                <Heart size={17} />
              </button>
              <button className="quick-add">+ Quick add</button>
            </div>
            <div className="product-info">
              <div className="product-meta">
                <span>Accessories</span>
                <span className="rating">★ 4.7</span>
              </div>
              <Link to="/shop/product/2" className="product-name">
                Minimal Everyday Backpack
              </Link>
              <div className="price-line">
                <b>$64.00</b>
                <del>$79.00</del>
              </div>
            </div>
          </article>
          <article className="product-card">
            <div className="product-image-wrap">
              <Link to="/shop/product/3">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85"
                  alt="Cloud Knit Running Shoes"
                />
              </Link>
              <span className="product-tag">New</span>
              <button className="save-btn" aria-label="Save">
                <Heart size={17} />
              </button>
              <button className="quick-add">+ Quick add</button>
            </div>
            <div className="product-info">
              <div className="product-meta">
                <span>Fashion</span>
                <span className="rating">★ 4.9</span>
              </div>
              <Link to="/shop/product/3" className="product-name">
                Cloud Knit Running Shoes
              </Link>
              <div className="price-line">
                <b>$112.00</b>
                <del>$140.00</del>
              </div>
            </div>
          </article>
          <article className="product-card">
            <div className="product-image-wrap">
              <Link to="/shop/product/4">
                <img
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85"
                  alt="Ceramic Pour-over Set"
                />
              </Link>
              <button className="save-btn" aria-label="Save">
                <Heart size={17} />
              </button>
              <button className="quick-add">+ Quick add</button>
            </div>
            <div className="product-info">
              <div className="product-meta">
                <span>Home</span>
                <span className="rating">★ 4.6</span>
              </div>
              <Link to="/shop/product/4" className="product-name">
                Ceramic Pour-over Set
              </Link>
              <div className="price-line">
                <b>$42.00</b>
                <del>$55.00</del>
              </div>
            </div>
          </article>
          <article className="product-card">
            <div className="product-image-wrap">
              <Link to="/shop/product/5">
                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=85"
                  alt="Everyday Analog Watch"
                />
              </Link>
              <span className="product-tag">Limited</span>
              <button className="save-btn" aria-label="Save">
                <Heart size={17} />
              </button>
              <button className="quick-add">+ Quick add</button>
            </div>
            <div className="product-info">
              <div className="product-meta">
                <span>Accessories</span>
                <span className="rating">★ 4.8</span>
              </div>
              <Link to="/shop/product/5" className="product-name">
                Everyday Analog Watch
              </Link>
              <div className="price-line">
                <b>$139.00</b>
                <del>$179.00</del>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}