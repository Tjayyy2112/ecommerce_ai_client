import { useState } from "react";
import Signup from "./pages/Signup";
import LoginPage from "./pages/LoginPage";
import LandingPage from "./pages/LandingPage";
import CategoryProducts from "./pages/CategoryProducts";
import Cart from "./pages/Cart";
import Toast from "./components/Toast";
import "./App.css";

function App() {
  const [page, setPage] = useState("signup");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [toast, setToast] = useState("");
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const navigate = (newPage, category = null) => {
    if (category) {
      setSelectedCategory(category);
    }
    setPage(newPage);
  };

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    showToast(`✨ ${product.name} added to cart!`);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const applyCoupon = (code) => {
    if (code === "tjay21") {
      setCouponApplied(true);
      setCoupon(code);
      showToast("🎉 Coupon tjay21 applied! 30% OFF on your order!");
      return true;
    } else if (code.trim() === "") {
      setCouponApplied(false);
      setCoupon("");
      return false;
    } else {
      showToast("❌ Invalid coupon code!");
      return false;
    }
  };

  const removeCoupon = () => {
    setCoupon("");
    setCouponApplied(false);
    showToast("Coupon removed");
  };

  const render = () => {
    if (page === "signup") return <Signup navigate={navigate} />;
    if (page === "login") return <LoginPage navigate={navigate} />;
    if (page === "category") 
      return (
        <CategoryProducts 
          navigate={navigate} 
          category={selectedCategory}
          showToast={showToast} 
          addToCart={addToCart} 
          cartCount={cart.length} 
        />
      );
    if (page === "cart") 
      return (
        <Cart 
          navigate={navigate} 
          cart={cart} 
          updateQuantity={updateQuantity} 
          removeFromCart={removeFromCart}
          coupon={coupon}
          couponApplied={couponApplied}
          applyCoupon={applyCoupon}
          removeCoupon={removeCoupon}
        />
      );
    if (page === "home" || page === "landing")
      return (
        <LandingPage 
          navigate={navigate} 
          showToast={showToast} 
          addToCart={addToCart} 
          cartCount={cart.length} 
        />
      );
    return (
      <LandingPage 
        navigate={navigate} 
        showToast={showToast} 
        addToCart={addToCart} 
        cartCount={cart.length} 
      />
    );
  };

  return (
    <>
      {render()}
      <Toast message={toast} />
    </>
  );
}

export default App;