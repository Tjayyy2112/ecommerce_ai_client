import { useState } from "react";
import { allProducts } from "../data/products";

const Products = ({ showToast, addToCart, isSmall = false, section = "trending" }) => {
  const [clickedId, setClickedId] = useState(null);
  const placeholderImage = "https://via.placeholder.com/300?text=No+Image";
  
  // Fallback images for products with display issues
  const fallbackImages = {
    13: "https://images.unsplash.com/photo-1520708304433-56e30e18ff2f?w=300&h=300&fit=crop",
    19: "https://images.unsplash.com/photo-1565797887537-08e48bb9f7f3?w=300&h=300&fit=crop",
  };
  
  // Get unique products for each section without repetition
  const getProductsForSection = () => {
    if (section === "trending") {
      // Trending products - different categories
      return [
        allProducts.find(p => p.id === 3),  // Wireless Headphones
        allProducts.find(p => p.id === 12), // Samsung Galaxy Book
        allProducts.find(p => p.id === 15), // Casual T-Shirt Pack
        allProducts.find(p => p.id === 27), // Sports Digital Watch
        allProducts.find(p => p.id === 34), // Bluetooth Speaker
        allProducts.find(p => p.id === 44), // PS5 Console
      ].filter(p => p);
    } else if (section === "bestsellers") {
      // Best sellers - different categories and different from trending
      return [
        allProducts.find(p => p.id === 2),  // Samsung Galaxy S24
        allProducts.find(p => p.id === 8),  // Dell XPS 15
        allProducts.find(p => p.id === 13), // Premium Leather Jacket
        allProducts.find(p => p.id === 19), // Smart LED Bulb Set
        allProducts.find(p => p.id === 25), // Premium Leather Watch
        allProducts.find(p => p.id === 31), // Wireless Headphones (but different id)
      ].filter(p => p);
    }
    return [];
  };

  const products = getProductsForSection();

  const renderStars = (rating) => {
    return (
      <div className="stars">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < Math.floor(rating) ? "filled" : "empty"}>
            ★
          </span>
        ))}
        <span className="rating-value">({Math.floor(rating * 10) / 10})</span>
      </div>
    );
  };

  return (
    <div className={`products-container ${isSmall ? "small" : ""}`}>
      <div className={`products ${isSmall ? "trending" : ""}`}>
        {products.map((p, i) => (
          <div key={i} className="product-card">
            <div className="product-image-wrapper">
              <img
                src={p.image || placeholderImage}
                alt={p.name}
                className="product-image"
                onError={(e) => {
                  e.target.onerror = null;
                  // Try fallback image first, then placeholder
                  e.target.src = fallbackImages[p.id] || placeholderImage;
                }}
              />
              <div className="product-badge">{p.tag}</div>
              <div className="discount-badge">{p.discount}</div>
            </div>
            
            <div className="product-details">
              <h3 className="product-name">{p.name}</h3>
              
              <div className="rating-section">
                {renderStars(p.rating)}
                <span className="reviews">{p.reviews.toLocaleString()}</span>
              </div>
              
              <div className="price-section">
                <span className="current-price">₹{p.price.toLocaleString()}</span>
                <span className="original-price">₹{p.originalPrice.toLocaleString()}</span>
              </div>
              
              <div className="delivery-info">
                <span className="delivery-icon">🚚</span>
                <span>{p.delivery}</span>
              </div>
              
              <button 
                className={`add-to-cart-btn ${clickedId === p.id ? "clicked" : ""}`}
                onClick={() => {
                  setClickedId(p.id);
                  addToCart(p);
                  setTimeout(() => setClickedId(null), 600);
                }}
              >
                <span className="btn-text">Add to Cart</span>
                <span className="btn-icon">✓</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;