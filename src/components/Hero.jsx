import { useState } from "react";

const Hero = ({ navigate }) => {
  const [currentBanner, setCurrentBanner] = useState(0);
  
  const banners = [
    { title: "Mega Year-End Sale", subtitle: "UP TO 70% OFF", color: "#ff6b6b" },
    { title: "Premium Electronics", subtitle: "Best Deals Today", color: "#4facfe" },
    { title: "Fashion Forward", subtitle: "Exclusive Offers", color: "#fa709a" },
  ];

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const categories = [
    { icon: "📱", name: "Mobiles" },
    { icon: "💻", name: "Laptops" },
    { icon: "👗", name: "Fashion" },
    { icon: "🏠", name: "Home" },
    { icon: "⌚", name: "Watches" },
    { icon: "🎧", name: "Audio" },
    { icon: "📷", name: "Cameras" },
    { icon: "🎮", name: "Gaming" },
  ];

  return (
    <>
      {/* Main Carousel Banner */}
      <section className="banner-carousel">
        <div className="carousel-container">
          <div 
            className="carousel-slide" 
            style={{ backgroundColor: banners[currentBanner].color }}
          >
            <div className="carousel-content">
              <h2>{banners[currentBanner].title}</h2>
              <p>{banners[currentBanner].subtitle}</p>
              <button 
                className="carousel-btn"
                onClick={() => navigate("category", "Electronics")}
              >
                SHOP NOW
              </button>
            </div>
          </div>
          
          <button className="carousel-arrow prev" onClick={prevBanner}>❮</button>
          <button className="carousel-arrow next" onClick={nextBanner}>❯</button>
          
          <div className="carousel-dots">
            {banners.map((_, i) => (
              <span 
                key={i} 
                className={`dot ${i === currentBanner ? "active" : ""}`}
                onClick={() => setCurrentBanner(i)}
              />
            ))}
          </div>
        </div>

        {/* Side Deals */}
        <div className="side-deals">
          <div 
            className="deal-card deals-1"
            onClick={() => navigate("category", "Watches")}
            style={{ cursor: "pointer" }}
          >
            <div className="deal-tag">BEST DEALS</div>
            <h3>₹4999</h3>
            <p>Premium Watches</p>
          </div>
          <div 
            className="deal-card deals-2"
            onClick={() => navigate("category", "Fashion")}
            style={{ cursor: "pointer" }}
          >
            <div className="deal-tag">FLASH SALE</div>
            <h3>₹2999</h3>
            <p>Sports Shoes</p>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="categories-section">
        <div className="categories-header">
          <h2>Shop by Category</h2>
        </div>
        <div className="categories-grid">
          {categories.map((cat, i) => (
            <div 
              key={i} 
              className="category-card"
              onClick={() => navigate("category", cat.name)}
              style={{ cursor: "pointer" }}
            >
              <div className="category-icon">{cat.icon}</div>
              <h4>{cat.name}</h4>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Hero;