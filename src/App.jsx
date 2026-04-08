import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhyChoose from "./components/WhyChoose";

import HomePage from "./pages/HomePage";
import MyOrdersPage from "./pages/MyOrdersPage";
import MyEnquiriesPage from "./pages/MyEnquiriesPage";
import NewEnquiryPage from "./pages/NewEnquiryPage";
import AccountSettingsPage from "./pages/AccountSettingsPage";
import PaymentMethodsPage from "./pages/PaymentMethodsPage";
import AddressesPage from "./pages/AddressesPage";
import ConvertToB2BPage from "./pages/ConvertToB2BPage";
import SecurityPage from "./pages/SecurityPage";
import ProductListingPage from "./pages/ProductListingPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import BrandLandingPage from "./pages/BrandLandingPage";
import PlaceholderPage from "./pages/PlaceholderPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import MorePage from "./pages/MorePage";
import ShopByBrandsPage from "./pages/ShopByBrandsPage";
import IndustrialDealsPage from "./pages/IndustrialDealsPage";
import SearchResultsPage from "./pages/SearchResultsPage";
import WishlistPage from "./pages/WishlistPage";
import { getAccountRedirectState, isUserLoggedIn } from "./data/appCore";

function ProtectedRoute({ children, redirectTo }) {
  const location = useLocation();

  if (isUserLoggedIn()) {
    return children;
  }

  const fallbackPath =
    typeof redirectTo === "string" && redirectTo ? redirectTo : location.pathname;
  const nextRoute = getAccountRedirectState(fallbackPath);

  return <Navigate to={nextRoute.path} replace state={nextRoute.state} />;
}

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/my-orders" element={<MyOrdersPage />} />
        <Route path="/track-orders" element={<MyOrdersPage />} />
        <Route path="/my-enquiries" element={<MyEnquiriesPage />} />
        <Route
          path="/account-settings"
          element={
            <ProtectedRoute redirectTo="/account-settings">
              <AccountSettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/account/payment-methods"
          element={
            <ProtectedRoute redirectTo="/account/payment-methods">
              <PaymentMethodsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/account/addresses"
          element={
            <ProtectedRoute redirectTo="/account/addresses">
              <AddressesPage />
            </ProtectedRoute>
          }
        />
        <Route path="/convert-to-b2b" element={<ConvertToB2BPage />} />
        <Route path="/security" element={<SecurityPage />} />
        <Route
          path="/category/:categorySlug/product/:productSlug"
          element={<ProductListingPage />}
        />
        <Route path="/products" element={<ProductListingPage />} />
        <Route
          path="/category/:categorySlug/related/:relatedSlug"
          element={<ProductDetailPage />}
        />
        <Route
          path="/slider-inner/:categorySlug/:relatedSlug"
          element={<ProductDetailPage />}
        />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/shop-by-brands" element={<ShopByBrandsPage />} />
        <Route path="/brands" element={<BrandLandingPage />} />
        <Route path="/brands/:brandSlug" element={<BrandLandingPage />} />
        <Route path="/shop-all" element={<PlaceholderPage />} />
        <Route path="/more-categories" element={<MorePage />} />
        <Route path="/industrial-deals/:slug" element={<IndustrialDealsPage />} />
        <Route path="/search" element={<SearchResultsPage />} />
        <Route path="/industrial-automation" element={<PlaceholderPage />} />
        <Route
          path="/industrial-automation/:subcategorySlug"
          element={<PlaceholderPage />}
        />
        <Route path="/addresses" element={<Navigate to="/account/addresses" replace />} />
        <Route
          path="/payment-methods"
          element={<Navigate to="/account/payment-methods" replace />}
        />
        <Route path="/support" element={<PlaceholderPage />} />
        <Route path="/support/:channel" element={<PlaceholderPage />} />
        <Route path="/about" element={<PlaceholderPage />} />
        <Route path="/careers" element={<PlaceholderPage />} />
        <Route path="/blog" element={<PlaceholderPage />} />
        <Route path="/contact-us" element={<PlaceholderPage />} />
        <Route path="/privacy" element={<PlaceholderPage />} />
        <Route path="/terms" element={<PlaceholderPage />} />
        <Route path="/returns" element={<PlaceholderPage />} />
        <Route path="/shipping" element={<PlaceholderPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/help-center" element={<PlaceholderPage />} />
        <Route path="/faqs" element={<PlaceholderPage />} />
        <Route path="/payments" element={<PlaceholderPage />} />
        <Route path="/sitemap" element={<PlaceholderPage />} />
        <Route path="/linkedin" element={<PlaceholderPage />} />
        <Route path="/instagram" element={<PlaceholderPage />} />
        <Route path="/rate-contract" element={<PlaceholderPage />} />
        <Route path="/new-enquiry" element={<NewEnquiryPage />} />
      </Routes>

      <WhyChoose />
      <Footer />
    </>
  );
}
