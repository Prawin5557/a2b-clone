import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

// Pages
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Billing from "./pages/Billing";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// --- HELPER: SMOOTH SCROLL TO TOP ---
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

// --- HELPER: PROTECT ADMIN ROUTES ---
const AdminRoute = ({ children }) => {
  const { user } = useApp();
  // Redirect to home if not an admin
  if (!user || user.role !== 'admin') return <Navigate to="/" />;
  return children;
};

// --- HELPER: PROTECT USER ROUTES ---
const PrivateRoute = ({ children }) => {
  const { user } = useApp();
  // Redirect to home if not logged in
  if (!user) return <Navigate to="/" />;
  return children;
};

// --- COMPONENT: PAGE WRAPPER FOR TRANSITIONS ---
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

function AppContent() {
  const location = useLocation();
  const [navHidden, setNavHidden] = useState(false);

  // --- SMART NAVBAR LOGIC (Global) ---
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    // Hide navbar when scrolling down, show when scrolling up
    if (latest > previous && latest > 150) {
      setNavHidden(true);
    } else {
      setNavHidden(false);
    }
  });

  return (
    <div className="relative min-h-screen bg-[#FDFCF7]">
      <ScrollToTop />
      
      {/* ANIMATED SMART NAVBAR */}
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={navHidden ? "hidden" : "visible"}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 z-[100] w-full"
      >
        <Navbar />
      </motion.nav>

      {/* PAGE ROUTES WITH STAGGERED REVEAL */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes */}
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />

          {/* User Routes */}
          <Route path="/checkout" element={<PrivateRoute><PageWrapper><Checkout /></PageWrapper></PrivateRoute>} />
          <Route path="/billing" element={<PrivateRoute><PageWrapper><Billing /></PageWrapper></PrivateRoute>} />
          <Route path="/orders" element={<PrivateRoute><PageWrapper><Orders /></PageWrapper></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><PageWrapper><Profile /></PageWrapper></PrivateRoute>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminRoute><PageWrapper><AdminDashboard /></PageWrapper></AdminRoute>} />
          
          {/* Catch-all Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AnimatePresence>

      <Footer />

      {/* GLOBAL BACKGROUND PATTERN (Subtle Texture) */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7z' fill='%23000' fill-opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '120px 120px'
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
}