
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
          <Link to="shop/category/kitchen-accessories" className="category-tile category-0">
            <span className="category-symbol">⌁</span>
            <div>
              <h3>Kitchen Accessories</h3>
              <p className='flex justify-between items-center'>Thoughtful tech <ArrowUpRight /></p>
            </div>
            
          </Link>
          <Link to="shop/category/furniture" className="category-tile category-1">
            <span className="category-symbol">✳</span>
            <div>
              <h3>Furniture</h3>
              <p className='flex justify-between items-center'>Everyday Essential <ArrowUpRight /></p>
            </div>
          </Link>
          <Link to='shop/category/home-decoration' className="category-tile category-2">
            <span className="category-symbol">⌂</span>
            <div>
              <h3>Home Decor</h3>
              <p className='flex justify-between items-center'>Make it yours <ArrowUpRight /></p>
            </div>
          </Link>
          <Link to="shop/category/smartphones"
          className="category-tile category-3">
            <span className="category-symbol">◇</span>
            <div>
              <h3>Phones</h3>
              <p className='flex justify-between items-center'>Finishing touch <ArrowUpRight /></p>
            </div>
          </Link>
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
          <Link to='/shop' className="btn btn-dark" >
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
