import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Lookbook from "./components/Lookbook";
import ProductPage from "./components/ProductPage";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import CartDrawer from "./components/CartDrawer";
import { CartProvider } from "./contexts/CartContext";
import AdminPage from "./components/AdminPage";  // ✅ Add this line

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <CartProvider>
      <Router>
        <Navbar onCartClick={() => setDrawerOpen(true)} />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route
            path="/product/:id"
            element={<ProductPage onAddToCart={() => setDrawerOpen(true)} />}
          />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/admin" element={<AdminPage />} /> {/* ✅ New route */}
        </Routes>
        <CartDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
      </Router>
    </CartProvider>
  );
}

export default App;



