const Navbar = ({ navigate, cartCount = 0 }) => {
  return (
    <nav className="nav">
      <div className="nav-left">
        <h2 className="logo" onClick={() => navigate("home")} style={{ cursor: "pointer" }}>✨ Tjay Mart</h2>
        <div className="nav-categories">
          <button 
            className="category-link"
            onClick={() => navigate("category", "Mobiles")}
          >
            Electronics
          </button>
          <button 
            className="category-link"
            onClick={() => navigate("category", "Fashion")}
          >
            Fashion
          </button>
          <button 
            className="category-link"
            onClick={() => navigate("category", "Home")}
          >
            Home
          </button>
          <button 
            className="category-link"
            onClick={() => navigate("category", "Gaming")}
          >
            Sports
          </button>
        </div>
      </div>

      <div className="nav-center">
        <div className="search-box">
          <input type="text" placeholder="Search products..." />
          <button>🔍</button>
        </div>
      </div>

      <div className="nav-right">
        <div className="nav-icons">
          <button className="icon-btn">❤️ <span className="badge">0</span></button>
          <button className="icon-btn" onClick={() => navigate("cart")}>🛒 <span className="badge">{cartCount}</span></button>
        </div>
        <div className="auth-buttons">
          <button className="auth-btn" onClick={() => navigate("login")}>Login</button>
          <button className="auth-btn signup" onClick={() => navigate("signup")}>Join Now</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;