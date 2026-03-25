import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";

// Assuming these are imported or mapped correctly in your project
import cat1 from "../assets/cat1.webp";
import cat2 from "../assets/cat2.png";
import cat3 from "../assets/cat3.png";
import cat4 from "../assets/cat4.png";
import cat5 from "../assets/cat5.png";
import cat6 from "../assets/cat6.png";
import cat7 from "../assets/cat7.png";
// import cat2 ... etc

const categories = [
  { id: "all", name: "All Collections", sub: "Explore Everything", image: cat1 },
  { id: "ghee", name: "Ghee Sweets", sub: "Pure Desi Ghee", image: cat2 }, // Reusing cat1 for demo
  { id: "snacks", name: "Savouries", sub: "Crunchy & Spicy", image: cat3 },
  { id: "milk", name: "Milk Sweets", sub: "Fresh & Creamy", image: cat4 },
  { id: "dry", name: "Dry Fruit", sub: "Premium Cashews", image: cat5 },
  { id: "mix", name: "Instant Mix", sub: "Home Flavors", image: cat6 },
  { id: "gift", name: "Gift Boxes", sub: "Luxury Gifting", image: cat7 },
];

export default function Categories({ onSelect }) {
  const [active, setActive] = useState("all");
  const scrollRef = useRef(null);

  const handleClick = (id) => {
    setActive(id);
    onSelect?.(id);
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - 300 : scrollLeft + 300;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="relative max-w-[1400px] mx-auto mt-12 px-6 group/container">
      {/* HEADER SECTION */}
      <div className="flex items-end justify-between mb-8 px-2">
        <div className="z-10">
          <span className="text-amber-500 font-bold tracking-[0.2em] text-[10px] uppercase">
            Browse by
          </span>
          <h2 className="text-3xl font-serif text-gray-900 mt-1">Our Categories</h2>
        </div>
        
        <div className="flex gap-2 z-10">
          <button onClick={() => scroll("left")} className="p-2 rounded-full border border-gray-100 bg-white shadow-sm hover:bg-gray-50 transition-colors">
            <ChevronLeft size={18} />
          </button>
          <button onClick={() => scroll("right")} className="p-2 rounded-full border border-gray-100 bg-white shadow-sm hover:bg-gray-50 transition-colors">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* CATEGORIES SCROLLABLE AREA */}
      <div 
        ref={scrollRef}
        className="flex items-center gap-6 overflow-x-auto scrollbar-hide pb-8 snap-x"
      >
        {categories.map((cat) => {
          const isActive = active === cat.id;
          return (
            <motion.div
              key={cat.id}
              onClick={() => handleClick(cat.id)}
              whileHover={{ y: -5 }}
              className={`relative flex flex-col items-center min-w-[150px] md:min-w-[170px] cursor-pointer transition-all duration-500 snap-center group
              ${isActive ? "opacity-100" : "opacity-80 hover:opacity-100"}`}
            >
              {/* THE IMAGE CONTAINER */}
              <div className="relative w-28 h-28 md:w-32 md:h-32 flex items-center justify-center mb-5">
                
                {/* ACTIVE BORDER FRAME (The Halo) */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="activeHalo"
                      className="absolute -inset-2 border-2 border-amber-400 rounded-[2rem] z-0"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </AnimatePresence>

                {/* IMAGE BOX - UPDATED TO COVER FULL AREA */}
                <div className={`relative z-10 w-full h-full rounded-3xl overflow-hidden transition-all duration-500 shadow-md
                ${isActive ? "scale-100 shadow-amber-200" : "scale-90 group-hover:scale-95"}`}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Subtle overlay to make text below easier to read if background is busy */}
                  <div className={`absolute inset-0 bg-black/5 transition-opacity ${isActive ? 'opacity-0' : 'opacity-100'}`} />
                </div>
              </div>

              {/* TEXT SECTION */}
              <div className="text-center relative z-10">
                <p className={`text-sm font-bold tracking-tight transition-all duration-300
                ${isActive ? "text-stone-900 scale-105" : "text-stone-500"}`}>
                  {cat.name}
                </p>
                <p className={`text-[9px] font-bold mt-1 uppercase tracking-[0.15em] transition-colors
                ${isActive ? "text-amber-600" : "text-stone-400"}`}>
                  {cat.sub}
                </p>
              </div>

              {/* ACTIVE INDICATOR DOT */}
              {isActive && (
                <motion.div 
                  layoutId="activeDot"
                  className="absolute -bottom-2 w-1.5 h-1.5 bg-amber-500 rounded-full"
                />
              )}
            </motion.div>
          );
        })}
      </div>
      
      {/* GRADIENT FADE */}
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white/80 to-transparent pointer-events-none z-0" />
    </div>
  );
}