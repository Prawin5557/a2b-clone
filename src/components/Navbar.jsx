import { ShoppingCart, User, MapPin, Search, ChevronDown, LogOut, LayoutDashboard, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, Link, useLocation } from "react-router-dom"; // Added useLocation
import { useApp } from "../context/AppContext";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const { user, cart, logout, searchQuery, setSearchQuery } = useApp(); // Connected search context
  const navigate = useNavigate();
  const location = useLocation(); // Track current page
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Dynamic Cart Calculations
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  // --- SMART SEARCH HANDLER ---
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    // If user is searching and NOT on the home page, redirect to home to show results
    if (value.length > 0 && location.pathname !== "/") {
      navigate("/");
    }
  };

  const clearSearch = () => setSearchQuery("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`sticky top-0 z-[100] transition-all duration-500 px-6 py-3 
        ${isScrolled 
          ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-stone-100" 
          : "bg-[#FDFCF7]"}`}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-8">
          
          {/* LEFT SECTION: LOGO & LOCATION */}
          <div className="flex items-center gap-8">
            <Link to="/" onClick={clearSearch}>
              <motion.div whileHover={{ scale: 1.02 }} className="cursor-pointer flex-shrink-0">
                <img src="/logo.png" alt="logo" className="h-10 w-auto object-contain" />
              </motion.div>
            </Link>

            <div className="hidden lg:flex items-center gap-3 px-4 py-1.5 rounded-full border border-stone-200/60 bg-white/50 hover:bg-white transition-colors cursor-pointer group">
              <div className="bg-amber-100 p-1.5 rounded-full text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-all">
                <MapPin size={16} />
              </div>
              <div className="leading-tight">
                <p className="text-[9px] uppercase tracking-[0.2em] text-stone-400 font-bold">Deliver to</p>
                <div className="flex items-center gap-1">
                  <p className="text-sm font-semibold text-stone-800 italic">
                    {user?.address ? `${user.address.slice(0, 15)}...` : "Adyar, Chennai"}
                  </p>
                  <ChevronDown size={14} className="text-stone-400" />
                </div>
              </div>
            </div>
          </div>

          {/* CENTER: SEARCH BAR (FULLY FUNCTIONAL) */}
          <div className="flex-1 max-w-xl relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-amber-600 transition-colors">
              <Search size={18} />
            </div>
            <input
              type="text"
              value={searchQuery} // Bind to global state
              onChange={handleSearchChange} // Update global state & navigate
              placeholder="Search for traditions (e.g. Mysore Pak)..."
              className="w-full bg-stone-100/50 border border-stone-200/60 rounded-full py-2.5 pl-12 pr-12 text-sm outline-none transition-all
              focus:bg-white focus:border-amber-200 focus:ring-4 focus:ring-amber-500/5 placeholder:text-stone-400"
            />
            {/* Clear Search Button */}
            <AnimatePresence>
              {searchQuery && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={clearSearch}
                  className="absolute right-12 top-1/2 -translate-y-1/2 p-1 hover:bg-stone-100 rounded-full text-stone-400 transition-colors"
                >
                  <X size={14} />
                </motion.button>
              )}
            </AnimatePresence>
            <kbd className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:inline-flex h-5 items-center gap-1 rounded border border-stone-200 bg-white px-1.5 font-mono text-[9px] font-medium text-stone-400">
              <span className="text-xs">⌘</span>K
            </kbd>
          </div>

          {/* RIGHT SECTION: ACTIONS */}
          <div className="flex items-center gap-3 md:gap-6">
            
            {/* ACCOUNT DROPDOWN */}
            <div className="relative">
              <button 
                onClick={() => user ? setShowUserMenu(!showUserMenu) : setShowAuth(true)}
                className="flex items-center gap-3 px-1 py-1 rounded-full hover:bg-stone-100 transition-all group"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-stone-100 text-stone-600 group-hover:bg-[#3D0A12] group-hover:text-white transition-all shadow-inner overflow-hidden border border-stone-200">
                  {user ? <span className="font-serif italic font-bold uppercase">{user.name[0]}</span> : <User size={20} />}
                </div>
                <div className="hidden xl:block text-left mr-2">
                  <p className="text-[9px] text-stone-400 font-bold uppercase tracking-widest leading-none mb-1">
                    {user ? "Authenticated" : "Welcome"}
                  </p>
                  <p className="text-sm font-bold text-stone-800 leading-none">
                    {user ? user.name.split(' ')[0] : "Sign In"}
                  </p>
                </div>
              </button>

              {/* USER MENU DROPDOWN */}
              <AnimatePresence>
                {showUserMenu && user && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-4 w-56 bg-white rounded-3xl shadow-2xl border border-stone-100 p-2 overflow-hidden"
                  >
                    {user.role === 'admin' && (
                      <button onClick={() => {navigate("/admin"); setShowUserMenu(false)}} className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-amber-50 text-amber-700 transition-colors text-sm font-bold uppercase tracking-tighter">
                        <LayoutDashboard size={18} /> Admin Dashboard
                      </button>
                    )}
                    <button onClick={() => {navigate("/profile"); setShowUserMenu(false)}} className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-stone-50 text-stone-700 transition-colors text-sm font-medium">
                      <User size={18} className="text-stone-400" /> My Profile
                    </button>
                    <button onClick={() => {navigate("/orders"); setShowUserMenu(false)}} className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-stone-50 text-stone-700 transition-colors text-sm font-medium">
                      <ChevronDown size={18} className="text-stone-400 -rotate-90" /> My Orders
                    </button>
                    <div className="h-[1px] bg-stone-100 my-2 mx-2" />
                    <button onClick={() => {logout(); setShowUserMenu(false)}} className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-red-50 text-red-500 transition-colors text-sm font-bold">
                      <LogOut size={18} /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* CART PILL */}
            <motion.button 
              onClick={() => navigate("/cart")}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative flex items-center gap-4 px-6 py-3 bg-[#1C1917] text-white rounded-full shadow-2xl shadow-black/20 hover:bg-black transition-all"
            >
              <div className="relative">
                <ShoppingCart size={20} strokeWidth={2.5} />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span 
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      className="absolute -top-3 -right-3 bg-amber-500 text-black text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full ring-4 ring-[#1C1917]"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <div className="hidden sm:block text-left border-l border-white/10 pl-4">
                <p className="text-[9px] text-stone-400 font-bold uppercase tracking-widest leading-none mb-1">Total</p>
                <p className="text-sm font-serif font-bold text-amber-400 leading-none">₹{cartTotal}</p>
              </div>
            </motion.button>

          </div>
        </div>
      </nav>

      {/* AUTH MODAL */}
      <AuthModal 
        isOpen={showAuth} 
        onClose={() => setShowAuth(false)} 
      />
    </>
  );
}