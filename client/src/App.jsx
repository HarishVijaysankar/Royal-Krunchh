import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import BulkOrders from './pages/BulkOrders';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOrders from './pages/admin/AdminOrders';
import AdminProducts from './pages/admin/AdminProducts';
import AdminContacts from './pages/admin/AdminContacts';
import AdminBlogs from './pages/admin/AdminBlogs';
import AdminFAQs from './pages/admin/AdminFAQs';

// Scroll to top helper on route navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Layout for all public-facing pages
const PublicLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

// 404 Fallback
const NotFound = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8 space-y-4">
    <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-brand-primary flex items-center justify-center font-extrabold text-2xl">
      404
    </div>
    <h2 className="text-2xl font-extrabold text-brand-charcoal">Page Not Found</h2>
    <p className="text-sm text-brand-muted max-w-md">
      The page you are looking for does not exist or has been relocated.
    </p>
    <a
      href="/"
      className="px-5 py-2.5 rounded-xl bg-brand-primary text-white font-bold text-xs uppercase tracking-wider"
    >
      Return to Home
    </a>
  </div>
);

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public Routes with Navbar, Footer & Floating WhatsApp */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/bulk-orders" element={<BulkOrders />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="contacts" element={<AdminContacts />} />
          <Route path="blogs" element={<AdminBlogs />} />
          <Route path="faqs" element={<AdminFAQs />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
