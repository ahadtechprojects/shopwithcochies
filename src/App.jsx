import {
  HashRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom"; // ✅ added Navigate
import { useEffect, useState } from "react";
import Navbar from "./components/Header";
import Footer from "./components/Footer";
import ShopPage from "./pages/ShopPage";
import ProductDetailsPage from "./pages/ProductDetails";
import CartPage from "./pages/CartPage";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import CheckOutPage from "./pages/CheckOutPage";
import PaymentPage from "./pages/PaymentPage";
import ThankYouPage from "./pages/ThankYouPage";
import WishlistPage from "./pages/WishlistPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import UserOrdersPage from "./pages/UserOrderPage";
import OrderDetailsPage from "./pages/OrderDetailsPage";
import AuthRoute from "./components/AuthRoute";
import LoadingSpinner from "./components/LoadingSpinner";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Footer Pages
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import FAQPage from "./pages/FAQPage";
import ReturnsPage from "./pages/ReturnsPage";
import ShippingPage from "./pages/ShippingPage";
import PolicyPage from "./pages/PolicyPage";

// Admin
import AdminApp from "./admin/AdminApp";
import { AdminAuthProvider } from "./admin/context/AdminAuthContext";

// 404 Page
import NotFound from "./pages/NotFound";

function AppContent() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (loading) return <LoadingSpinner />;

  const isAdminRoute = location.pathname.startsWith("/admin");
  const isNotFoundRoute = location.pathname === "/404";

  return (
    <>
      {!isAdminRoute && !isNotFoundRoute && <Navbar />}

      <Routes>
        {/* Redirect root "/" to "/shop" */}
        <Route path="/" element={<Navigate to="/shop" replace />} />

        {/* Main Pages */}
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route
          path="/checkout"
          element={
            <AuthRoute>
              <CheckOutPage />
            </AuthRoute>
          }
        />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings/user" element={<SettingsPage />} />
        <Route path="/orders" element={<UserOrdersPage />} />
        <Route path="/orders/:orderId" element={<OrderDetailsPage />} />

        {/* Footer Pages */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/returns" element={<ReturnsPage />} />
        <Route path="/shipping" element={<ShippingPage />} />
        <Route path="/privacy" element={<PolicyPage />} />

        {/* Admin Routes */}
        <Route
          path="/admin/*"
          element={
            <AdminAuthProvider>
              <AdminApp />
            </AdminAuthProvider>
          }
        />

        {/* 404 Route */}
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {!isAdminRoute && !isNotFoundRoute && <Footer />}
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
          <AppContent />
          <ToastContainer
            position="top-right"
            autoClose={2000}
            hideProgressBar
            newestOnTop
            closeOnClick
            pauseOnHover
            draggable
            theme="dark"
          />
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
