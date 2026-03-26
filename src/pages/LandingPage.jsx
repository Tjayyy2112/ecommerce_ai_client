import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Products from "../components/Products";

const LandingPage = ({ navigate, showToast, addToCart, cartCount = 0 }) => {
  return (
    <div className="landing-page">
      <Navbar navigate={navigate} cartCount={cartCount} />
      <Hero navigate={navigate} />
      
      {/* Trending Deals Section */}
      <section className="trending-section">
        <div className="section-header">
          <h2>🔥 Trending Deals</h2>
          <button 
            className="view-all"
            onClick={() => navigate("category", "Mobiles")}
          >
            View All →
          </button>
        </div>
        <Products showToast={showToast} addToCart={addToCart} isSmall={true} section="trending" />
      </section>

      {/* Featured Banner */}
      <section className="featured-banner">
        <div className="banner-content">
          <h2>Exclusive Member Offers</h2>
          <p>Join now and get ₹500 off on your first purchase!</p>
          <button className="join-btn" onClick={() => navigate("category", "Fashion")}>Join Now</button>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="best-sellers-section">
        <div className="section-header">
          <h2>⭐ Best Sellers</h2>
          <button 
            className="view-all"
            onClick={() => navigate("category", "Laptops")}
          >
            View All →
          </button>
        </div>
        <Products showToast={showToast} addToCart={addToCart} section="bestsellers" />
      </section>

      {/* Footer Promotional */}
      <section className="footer-promo">
        <div className="promo-item">
          <span className="promo-icon">🚚</span>
          <h4>Free Shipping</h4>
          <p>On orders above ₹500</p>
        </div>
        <div className="promo-item">
          <span className="promo-icon">🔒</span>
          <h4>Secure Payment</h4>
          <p>100% Safe & Secure</p>
        </div>
        <div className="promo-item">
          <span className="promo-icon">↩️</span>
          <h4>Easy Returns</h4>
          <p>30-Day Return Policy</p>
        </div>
        <div className="promo-item">
          <span className="promo-icon">📞</span>
          <h4>24/7 Support</h4>
          <p>Dedicated Support Team</p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;