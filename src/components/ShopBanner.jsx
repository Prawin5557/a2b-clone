import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MapPin, ArrowUpRight, Sparkles, Navigation } from "lucide-react";
// Replace with your actual local path
import storeImage from "../assets/shop.png"; 

export default function ShopBanner() {
  const containerRef = useRef(null);

  // 1. Cinematic Parallax logic
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Image moves slower than the container for depth
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6]);

  return (
    <section 
      ref={containerRef}
      className="relative w-[95%] max-w-[1400px] mx-auto -mt-16 z-30 px-2"
    >
      <div className="relative h-[500px] md:h-[600px] w-full overflow-hidden rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.3)] bg-stone-950">
        
        {/* PARALLAX STORE IMAGE */}
        <motion.div 
          style={{ y, scale, opacity }} 
          className="absolute inset-0 w-full h-[120%]"
        >
          <img
            src={storeImage}
            alt="A2B Flagship Store"
            className="w-full h-full object-cover brightness-[0.6] contrast-[1.1] saturate-[0.9]"
          />
          
          {/* MULTI-STAGE GRADIENT OVERLAYS */}
          {/* Bottom Fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-90" />
          {/* Left Text Support Fade */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-transparent to-transparent md:block hidden" />
          {/* Vignette */}
          <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.5)]" />
        </motion.div>

        {/* 2. FLOATING CONTENT: EDITORIAL LAYOUT */}
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            {/* LOCATION BADGE */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-full bg-amber-500 flex items-center justify-center text-black shadow-lg shadow-amber-500/20">
                <MapPin size={20} strokeWidth={2.5} />
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-[0.4em] text-amber-400 uppercase block leading-none">
                  Visit Flagship
                </span>
                <span className="text-white text-sm font-medium">Adyar, Chennai</span>
              </div>
            </div>

            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-[1.1]">
              The Heart of Our <br />
              <span className="italic text-amber-100 font-light">Heritage Kitchen.</span>
            </h2>

            <p className="text-stone-300 text-sm md:text-lg font-light mb-10 leading-relaxed max-w-md">
              Experience the authentic atmosphere where tradition has been crafted daily since 1988. 
            </p>

            {/* INTERACTIVE ACTIONS */}
            <div className="flex flex-wrap gap-5">
              <button className="group relative flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-amber-400 transition-all duration-300 shadow-xl shadow-black/20">
                Explore the Store
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              
              <button className="flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm text-white border border-white/20 hover:bg-white/10 backdrop-blur-md transition-all">
                <Navigation size={18} className="text-amber-400" />
                Get Directions
              </button>
            </div>
          </motion.div>
        </div>

        {/* 3. THE "ROTATING SEAL" (AUTHENTICITY MARK) */}
        <div className="absolute top-12 right-12 hidden lg:block">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="relative w-40 h-40 flex items-center justify-center"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <path id="circlePath" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0 " fill="transparent" />
              <text className="text-[9.5px] font-bold uppercase tracking-[0.25em] fill-amber-400/40">
                <textPath xlinkHref="#circlePath">
                  • CRAFTING TRADITION • ADYAR ANANDA BHAVAN • ESTD 1988 •
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-amber-500/60">
               <Sparkles size={24} className="mb-1" />
               <span className="text-[8px] font-bold tracking-widest uppercase">Pure</span>
            </div>
          </motion.div>
        </div>

        {/* 4. PREMIUM DECORATIVE ELEMENTS */}
        <div className="absolute top-0 right-0 p-12 pointer-events-none opacity-20">
          <div className="h-[1px] w-32 bg-gradient-to-l from-white to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 p-12 pointer-events-none opacity-20">
          <div className="h-[1px] w-32 bg-gradient-to-r from-white to-transparent" />
        </div>

        {/* PROGRESS BAR STRIP */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/5">
          <motion.div 
             initial={{ width: 0 }}
             whileInView={{ width: "100%" }}
             viewport={{ once: true }}
             transition={{ duration: 2.5, ease: "easeInOut" }}
             className="h-full bg-amber-500" 
          />
        </div>
      </div>
    </section>
  );
}