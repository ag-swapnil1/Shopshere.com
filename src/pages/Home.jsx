
import { Truck, ShieldCheck, RotateCcw, Star, ArrowUpRight, Heart } from 'lucide-react';

import {Link} from 'react-router'

export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <i /> THE EVERYDAY EDIT — VOL. 04
          </span>
          <h1>
            Find your
            <br />
            <em>kind</em> of good.
          </h1>
          <p>
            Objects worth keeping. Little upgrades that make a big difference.
            Discover pieces picked for how you really live.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-dark" to='shop'>
              Explore the collection ↗
            </Link>
          </div>
          <div className="hero-note">
            <div className="avatar-stack">
              <span>J</span>
              <span>M</span>
              <span>A</span>
            </div>
            <span>
              <b>Loved by 12k+ shoppers</b>
              <small>Thoughtful finds, happy homes.</small>
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=85"
            alt="Minimal living room"
          />
          <div className="hero-sticker">
            <span>THE</span>
            <b>
              good
              <br />
              edit
            </b>
            <small>made for you ↗</small>
          </div>
          <div className="image-caption">01 / MAKE ROOM FOR GOOD</div>
        </div>
      </section>
      <section className="trust-strip">
        <div>
          <Truck />
          <span>
            <b>Free shipping</b>
            <small>On orders over $75</small>
          </span>
        </div>
        <div>
          <ShieldCheck />
          <span>
            <b>Made to last</b>
            <small>Quality, always first</small>
          </span>
        </div>
        <div>
          <RotateCcw />
          <span>
            <b>Easy returns</b>
            <small>30 days to decide</small>
          </span>
        </div>
        <div>
          <Star />
          <span>
            <b>People approved</b>
            <small>12k+ happy customers</small>
          </span>
        </div>
      </section>
      <section className="section categories-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A LITTLE BIT OF EVERYTHING</span>
            <h2>
              Browse by <em>feeling.</em>
            </h2>
          </div>
          <Link className="text-link" to="shop">
            View all categories →
          </Link>
        </div>
        <div className="category-grid">
          <Link to="shop" className="category-tile category-0">
            <span className="category-symbol">⌁</span>
            <div>
              <h3>Electronics</h3>
              <p className='flex justify-between items-center'>Thoughtful tech <ArrowUpRight /></p>
            </div>
            
          </Link>
          <Link to="shop" className="category-tile category-1">
            <span className="category-symbol">✳</span>
            <div>
              <h3>Fashion</h3>
              <p className='flex justify-between items-center'>Everyday Essential <ArrowUpRight /></p>
            </div>
          </Link>
          <Link to='productdetails' className="category-tile category-2">
            <span className="category-symbol">⌂</span>
            <div>
              <h3>Home</h3>
              <p className='flex justify-between items-center'>Make it yours <ArrowUpRight /></p>
            </div>
          </Link>
          <Link to="shop"
          className="category-tile category-3">
            <span className="category-symbol">◇</span>
            <div>
              <h3>Accessories</h3>
              <p className='flex justify-between items-center'>Finishing touch <ArrowUpRight /></p>
            </div>
          </Link>
        </div>
      </section>
      <section className="section featured-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE ONES YOU CAME FOR</span>
            <h2>
              Good things, <em>on repeat.</em>
            </h2>
            <p className="section-subtitle">
              A few customer favourites that earn their place.
            </p>
          </div>
          <Link to="shop" className="text-link">
            Shop everything →
          </Link>
        </div>
        <div className="product-grid">
          <article className="product-card">
            <div className="product-image-wrap">
              <Link to='productdetails'>
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85"
                  alt="Studio Wireless Headphones"
                />
              </Link>
              <span className="product-tag">Bestseller</span>
              <button className="save-btn" aria-label="Save">
                <Heart size={18}/>
              </button>
              <button className="quick-add">+ Quick add</button>
            </div>
            <div className="product-info">
              <div className="product-meta">
                <span>Electronics</span>
                <span className="rating">★ 4.8</span>
              </div>
              <Link to='productdetails' className="product-name">
                Studio Wireless Headphones
              </Link>
              <div className="price-line">
                <b>$89.99</b>
                <del>$119.99</del>
              </div>
            </div>
          </article>
          <article className="product-card">
            <div className="product-image-wrap">
              <Link to='productdetails'>
                <img
                  src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=85"
                  alt="Minimal Everyday Backpack"
                />
              </Link>
              <span className="product-tag">Popular</span>
              <button className="save-btn" aria-label="Save">
                <Heart size={18}/>
              </button>
              <button className="quick-add">+ Quick add</button>
            </div>
            <div className="product-info">
              <div className="product-meta">
                <span>Accessories</span>
                <span className="rating">★ 4.7</span>
              </div>
              <Link to='productdetails' className="product-name">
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
              <Link to='productdetails'>
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85"
                  alt="Cloud Knit Running Shoes"
                />
              </Link>
              <span className="product-tag">New</span>
              <button className="save-btn" aria-label="Save">
                <Heart size={18}/>
              </button>
              <button className="quick-add">+ Quick add</button>
            </div>
            <div className="product-info">
              <div className="product-meta">
                <span>Fashion</span>
                <span className="rating">★ 4.9</span>
              </div>
             <Link to='productdetails' className="product-name">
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
              <Link to='productdetails'>
                <img
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85"
                  alt="Ceramic Pour-over Set"
                />
              </Link>

              <button className="save-btn" aria-label="Save">
                <Heart size={18}/>
              </button>
              <button className="quick-add">+ Quick add</button>
            </div>
            <div className="product-info">
              <div className="product-meta">
                <span>Home</span>
                <span className="rating">★ 4.6</span>
              </div>
              <Link to='productdetails' className="product-name">
                Ceramic Pour-over Set
              </Link>
              <div className="price-line">
                <b>$42.00</b>
                <del>$55.00</del>
              </div>
            </div>
          </article>
        </div>
      </section>
      <section className="editorial">
        <div className="editorial-image">
          <img
            src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1200&q=85"
            alt="Styled interior"
          />
        </div>
        <div className="editorial-copy">
          <span className="eyebrow">LESS, BUT BETTER</span>
          <h2>
            Keep what
            <br />
            makes you <em>feel good.</em>
          </h2>
          <p>
            We believe the best things aren't always the loudest. They're the
            well-made, well-loved pieces that quietly make your everyday a
            little brighter.
          </p>
          <Link to='productdetails' className="btn btn-dark" >
            Meet your new favourites ↗
          </Link>
        </div>
      </section>
      <section className="bottom-cta">
        <span className="eyebrow">YOUR NEXT FAVOURITE IS WAITING</span>
        <h2>
          Make everyday
          <br />
          <em>a little more you.</em>
        </h2>
      </section>
    </div>
  );
}
