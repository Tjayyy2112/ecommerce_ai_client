import { useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/Cart.css";

const Cart = ({ navigate, cart, updateQuantity, removeFromCart, coupon, couponApplied, applyCoupon, removeCoupon }) => {
  const [couponCode, setCouponCode] = useState("");

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateSavings = () => {
    return cart.reduce((total, item) => {
      const savings = (item.originalPrice - item.price) * item.quantity;
      return total + savings;
    }, 0);
  };

  const calculateDiscount = () => {
    if (couponApplied) {
      return Math.floor(calculateTotal() * 0.3); // 30% off for tjay21
    }
    return 0;
  };

  const calculateFinalTotal = () => {
    return calculateTotal() - calculateDiscount();
  };

  const handleApplyCoupon = () => {
    const normalizedCode = couponCode.trim().toUpperCase();
    if (normalizedCode && applyCoupon(normalizedCode)) {
      setCouponCode("");
    }
  };

  const placeholderImage = "https://via.placeholder.com/300?text=No+Image";

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert(
      `Order placed! Total: ₹${calculateFinalTotal().toLocaleString()}${
        couponApplied ? ` (₹${calculateDiscount().toLocaleString()} saved with coupon!)` : ""
      }`
    );
    navigate("home");
  };

  return (
    <div className="cart-page">
      <Navbar navigate={navigate} cartCount={cart.length} />
      
      <div className="cart-container">
        <h1>🛒 Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <button onClick={() => navigate("home")} className="continue-shopping-btn">
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  
                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p className="item-price">₹{item.price.toLocaleString()}</p>
                    <p className="item-original-price">₹{item.originalPrice.toLocaleString()}</p>
                  </div>

                  <div className="cart-item-quantity">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="qty-btn"
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-item-total">
                    <p>₹{(item.price * item.quantity).toLocaleString()}</p>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-box">
                <h2>Order Summary</h2>
                
                <div className="summary-row">
                  <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  <span>₹{calculateTotal().toLocaleString()}</span>
                </div>

                <div className="summary-row savings">
                  <span>💰 Savings</span>
                  <span>₹{calculateSavings().toLocaleString()}</span>
                </div>

                <div className="summary-row shipping">
                  <span>🚚 Shipping</span>
                  <span className="free">FREE</span>
                </div>

                {/* Coupon Code Section */}
                <div className="coupon-section">
                  <h4>Apply Coupon Code</h4>
                  {couponApplied ? (
                    <div className="coupon-applied">
                      <div className="coupon-info">
                        <span className="coupon-badge">✓ {coupon.toUpperCase()}</span>
                        <span className="coupon-text">30% OFF Applied</span>
                      </div>
                      <button 
                        onClick={removeCoupon}
                        className="remove-coupon-btn"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="coupon-input-group">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleApplyCoupon()}
                        placeholder="Enter coupon code"
                        className="coupon-input"
                        maxLength="20"
                      />
                      <button 
                        onClick={handleApplyCoupon}
                        disabled={!couponCode.trim()}
                        className="apply-coupon-btn"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  <p className="coupon-hint">Use code: <strong>tjay21</strong> for 30% OFF</p>
                </div>

                <div className="summary-divider"></div>

                {couponApplied && (
                  <div className="summary-row discount">
                    <span>🎉 Coupon Discount (30%)</span>
                    <span>-₹{calculateDiscount().toLocaleString()}</span>
                  </div>
                )}

                <div className="summary-row total">
                  <span>Total Amount</span>
                  <span>₹{calculateFinalTotal().toLocaleString()}</span>
                </div>

                <button onClick={handleCheckout} className="checkout-btn">
                  Proceed to Checkout
                </button>

                <button 
                  onClick={() => navigate("home")}
                  className="continue-shopping-link"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
