
import React, { Suspense, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { SettingsProvider } from './context/SettingsContext';
import { Loader } from 'lucide-react';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import SocialFloating from './components/SocialFloating';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy Load Pages
const HomePage = React.lazy(() => import('./pages/Home'));
const AboutPage = React.lazy(() => import('./pages/About'));
const OurLegacyPage = React.lazy(() => import('./pages/OurLegacy'));
const ProductPage = React.lazy(() => import('./pages/ProductDetails'));
const CartScreen = React.lazy(() => import('./pages/Cart'));
const CheckoutScreen = React.lazy(() => import('./pages/Checkout'));
const LoginScreen = React.lazy(() => import('./pages/Login'));
const SignupScreen = React.lazy(() => import('./pages/Signup'));
const Shop = React.lazy(() => import('./pages/Shop'));
const Blog = React.lazy(() => import('./pages/Blog'));
const AdminDashboard = React.lazy(() => import('./pages/AdminDashboard'));
const TechnicalSpecs = React.lazy(() => import('./pages/TechnicalSpecs'));
const OrderHistory = React.lazy(() => import('./pages/OrderHistory'));
const AffiliatePortal = React.lazy(() => import('./pages/AffiliatePortal'));

// Global Referral Listener
const ReferralTracker = () => {
  const location = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const refId = params.get('ref');
    if (refId) {
      localStorage.setItem('rbay_affiliate_id', refId);
      localStorage.setItem('rbay_affiliate_timestamp', Date.now().toString());
    }
  }, [location]);
  return null;
};

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-primary">
    <Loader className="animate-spin text-accent" size={40} />
  </div>
);

const App: React.FC = () => {
  return (
    <AuthProvider>
      <SettingsProvider>
        <WishlistProvider>
          <CartProvider>
            <Router>
              <ReferralTracker />
              <div className="flex flex-col min-h-screen bg-primary text-slate font-sans">
                <Header />
                <main className="flex-grow">
                  <Suspense fallback={<PageLoader />}>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/legacy" element={<OurLegacyPage />} />
                      <Route path="/product/:id" element={<ProductPage />} />
                      <Route path="/cart" element={<CartScreen />} />
                      <Route path="/cart/:id" element={<CartScreen />} />
                      <Route path="/checkout" element={<CheckoutScreen />} />
                      <Route path="/login" element={<LoginScreen />} />
                      <Route path="/signup" element={<SignupScreen />} />
                      <Route path="/shop" element={<Shop />} />
                      <Route path="/blog" element={<Blog />} />
                      <Route path="/affiliate" element={<AffiliatePortal />} />

                      <Route path="/orders" element={
                        <ProtectedRoute>
                          <OrderHistory />
                        </ProtectedRoute>
                      } />

                      <Route path="/admin" element={
                        <ProtectedRoute requiredRole="developer">
                          <AdminDashboard />
                        </ProtectedRoute>
                      } />
                      
                      <Route path="/specs" element={
                        <ProtectedRoute requiredRole="developer">
                          <TechnicalSpecs />
                        </ProtectedRoute>
                      } />
                      
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </Suspense>
                </main>
                <Footer />
                <ChatWidget />
                <SocialFloating />
              </div>
            </Router>
          </CartProvider>
        </WishlistProvider>
      </SettingsProvider>
    </AuthProvider>
  );
};

export default App;
