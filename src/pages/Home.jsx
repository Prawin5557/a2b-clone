import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Gift, ArrowRight, SearchX, Percent } from "lucide-react";

// Components
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Handpicked from "../components/Handpicked";
import Offers from "../components/Offers";
import ProductCard from "../components/ProductCard";
import ExploreSection from "../components/ExploreSection";
import ShopBanner from "../components/ShopBanner";

// Context
import { useApp } from "../context/AppContext";

export default function Home() {
  // ✅ Added claimOffer from context
  const { products, user, searchQuery, offers, claimOffer } = useApp(); 
  
  const [isLoading, setIsLoading] = useState(true);
  const [loadingPercent, setLoadingPercent] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  
  const [selectedCategory, setSelectedCategory] = useState("all");
  const menuRef = useRef(null);

  // --- DYNAMIC POPUP LOGIC ---
  const activePopup = offers?.find(o => o.type === 'popup');

  // 1. SMART SEARCH AUTO-SCROLL
  useEffect(() => {
    if (searchQuery.length > 1) {
      const offset = 120; 
      const elementTop = menuRef.current?.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementTop - offset, behavior: "smooth" });
    }
  }, [searchQuery]);

  // 2. CHOREOGRAPHED LOADING
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingPercent((prev) => (prev >= 100 ? 100 : prev + 1));
    }, 20);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => { clearInterval(interval); clearTimeout(timer); };
  }, []);

  // ✅ FIXED POPUP TRIGGER: Uses sessionStorage to stay hidden for the whole session
  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem("heritagePopupSeen");

    if (!isLoading && user?.role !== 'admin' && activePopup && !hasSeenPopup) {
      const popupTimer = setTimeout(() => {
        setShowPopup(true);
        // Mark as seen immediately so it doesn't re-trigger
        sessionStorage.setItem("heritagePopupSeen", "true");
      }, 2000);
      return () => clearTimeout(popupTimer);
    }
  }, [isLoading, user, activePopup]);

  // 3. FILTERING LOGIC
  const categoryMap = {
    all: "all", ghee: "sweets", milk: "sweets", dry: "dry-fruits", 
    snacks: "snacks", mix: "halwa", gift: "ladoo"
  };

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "all" || p.category === categoryMap[selectedCategory];
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setTimeout(() => {
      menuRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const loadingWords = ["Traditional", "Authentic", "Handcrafted", "A2B"];

  return (
    <div className="relative min-h-screen bg-[#FDFCF7] text-stone-900 overflow-x-hidden">
      
      {/* --- ULTRA PREMIUM SPLASH LOADER --- */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            exit={{ y: "-100%" }} 
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} 
            className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-[#1c1917]"
          >
            <div className="relative z-10 flex flex-col items-center">
              <div className="h-16 relative w-64 flex justify-center items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={loadingWords[Math.min(Math.floor(loadingPercent / 26), 3)]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute text-white font-serif italic text-4xl md:text-6xl tracking-tighter"
                  >
                    {loadingWords[Math.min(Math.floor(loadingPercent / 26), 3)]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-12 flex flex-col items-center w-48">
                <span className="text-amber-500/60 font-mono text-[9px] tracking-[0.4em] mb-4 uppercase">
                  Initializing Heritage {loadingPercent}%
                </span>
                <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${loadingPercent}%` }}
                    className="absolute inset-y-0 left-0 bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- WELCOME POPUP --- */}
      <AnimatePresence>
        {showPopup && activePopup && (
          <div className="fixed inset-0 z-[1001] flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowPopup(false)} className="absolute inset-0 bg-stone-950/70 backdrop-blur-md" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl bg-[#FDFCF7] rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-[480px] border border-white/20">
              <button onClick={() => setShowPopup(false)} className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-white/80 backdrop-blur-md hover:bg-[#3D0A12] hover:text-white transition-all shadow-md"><X size={18} /></button>
              
              <div className="w-full md:w-[45%] h-full relative overflow-hidden">
                <img src={activePopup.img} className="w-full h-full object-cover scale-105" alt="Offer" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D0A12]/80 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8">
                    <div className="flex items-center gap-2 bg-amber-500 text-[#3D0A12] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-2 shadow-lg">
                        <Percent size={12} /> {activePopup.percentage}% OFF
                    </div>
                </div>
              </div>

              <div className="w-full md:w-[55%] p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-amber-600 mb-4">
                    <Gift size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Exclusive Privilege</span>
                </div>
                <h3 className="text-3xl font-serif mb-4 text-stone-900 leading-tight">
                    {activePopup.title}
                </h3>
                <p className="text-stone-500 text-sm mb-10 leading-relaxed font-light italic">
                    "{activePopup.detail}"
                </p>
                {/* ✅ CLAIM LOGIC INTEGRATED HERE */}
                <button 
                  onClick={() => {
                    claimOffer(activePopup); 
                    setShowPopup(false);
                  }} 
                  className="group w-full py-4 bg-stone-900 text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#3D0A12] transition-all flex items-center justify-center gap-3 shadow-xl"
                >
                    Claim Your Gift <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- BACKGROUND PATTERN --- */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.06]" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm56-76c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z' fill='%23000' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`, backgroundSize: '100px 100px' }} 
      />

      <main className="relative z-10 pt-20">
        <Hero />
        <div className="py-12"><Categories onSelect={handleCategorySelect} /></div>
        <Handpicked />

        <section ref={menuRef} className="max-w-[1400px] mx-auto px-6 mt-24 min-h-[500px]">
          <div className="flex flex-col items-center mb-16 text-center">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles size={16} className="text-amber-500" />
              <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-stone-400">
                {searchQuery ? `Searching for "${searchQuery}"` : "The Selection"}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif italic text-stone-800 uppercase tracking-tighter">
              {searchQuery ? "Results Found" : selectedCategory === "all" ? "Our Masterpieces" : `${selectedCategory} Collection`}
            </h2>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
              {filteredProducts.map((p, index) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} viewport={{ once: true }}>
                  <ProductCard item={p} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-6 text-stone-300">
                <SearchX size={40} />
              </div>
              <h3 className="text-2xl font-serif text-stone-800 italic">No traditions found</h3>
              <p className="text-stone-500 text-sm mt-2">Try a different search term or category.</p>
            </motion.div>
          )}
        </section>

        <div className="mt-40"><Offers /></div>
        <div className="mt-40"><ExploreSection /></div>
        <div className="mt-24 pb-20"><ShopBanner /></div>
      </main>
    </div>
  );
}