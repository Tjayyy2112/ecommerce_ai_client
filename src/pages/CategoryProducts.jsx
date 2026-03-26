import { useState } from "react";
import Navbar from "../components/Navbar";
import { getProductsByCategory } from "../data/products";
import "../styles/CategoryProducts.css";

const CategoryProducts = ({ navigate, category, showToast, addToCart, cartCount = 0 }) => {
  const [clickedId, setClickedId] = useState(null);
  const [sortBy, setSortBy] = useState("relevance");
  const placeholderImage = "https://via.placeholder.com/300?text=No+Image";
  
  // Fallback images for products with display issues
  const fallbackImages = {
    13: "https://images.unsplash.com/photo-1520708304433-56e30e18ff2f?w=300&h=300&fit=crop",
    19: "https://images.unsplash.com/photo-1565797887537-08e48bb9f7f3?w=300&h=300&fit=crop",
  };
  
  const products = getProductsByCategory(category) || [];

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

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
    <div className="category-products-page">
      <Navbar navigate={navigate} cartCount={cartCount} />
      
      <div className="category-container">
        <div className="category-header">
          <h1>📦 {category}</h1>
          <p>{products.length} Products Available</p>
        </div>

        <div className="category-controls">
          <div className="sort-section">
            <label>Sort By:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="relevance">Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          <button onClick={() => navigate("home")} className="back-btn">
            ← Back to Home
          </button>
        </div>

        <div className="products-grid">
          {sortedProducts.length === 0 ? (
            <div className="no-products">
              <p>No products found in this category</p>
            </div>
          ) : (
            sortedProducts.map((p) => (
              <div key={p.id} className="product-card">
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
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryProducts;
