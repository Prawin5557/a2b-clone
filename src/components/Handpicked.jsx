import { motion } from "framer-motion";
import { ArrowUpRight, Star, Trophy } from "lucide-react";

// images
import hand1 from "../assets/hand1.png";
import hand2 from "../assets/hand2.png";

const Handpicked = () => {
  return (
    <section className="relative mx-auto mt-16 w-[95%] max-w-[1200px]">
      {/* 1. DECORATIVE HEADER (Smaller & Cleaner) */}
      <div className="flex flex-col items-center mb-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 mb-2"
        >
          <div className="h-[1px] w-6 bg-amber-400" />
          <span className="text-[9px] font-bold tracking-[0.3em] text-amber-600 uppercase">
            Curated Selection
          </span>
          <div className="h-[1px] w-6 bg-amber-400" />
        </motion.div>
        <h2 className="text-3xl md:text-4xl font-serif text-stone-900 italic">
          Handpicked Delights
        </h2>
      </div>

      {/* 2. THE MAIN DISPLAY CONTAINER */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        
        {/* LEFT CARD: SIGNATURE SERIES */}
        <motion.div
          whileHover="hover"
          className="group relative h-[340px] md:h-[400px] overflow-hidden rounded-[2.5rem] bg-stone-100 shadow-xl border border-stone-200/50 cursor-pointer"
        >
          {/* FULL SIZE BACKGROUND IMAGE */}
          <motion.img
            variants={{
              hover: { scale: 1.08 }
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            src={hand1}
            alt="Signature"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* GRADIENT OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/10 to-transparent opacity-80" />

          {/* PREMIUM TAG (Smaller) */}
          <div className="absolute top-6 right-6 z-20 flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
            <Trophy size={12} className="text-amber-400" />
            <span className="text-[9px] font-bold uppercase tracking-widest text-white">Editor's Choice</span>
          </div>

          {/* TEXT CONTENT (Tightened Padding) */}
          <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
            <h3 className="text-2xl md:text-3xl font-serif text-white mb-1.5 leading-tight">
              Signature <br /> <span className="italic">Series</span>
            </h3>
            <p className="text-stone-300 text-xs md:text-sm font-light max-w-[260px] leading-relaxed">
              The definitive handcrafted collection of our finest assortments.
            </p>
            
            <button className="mt-4 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-widest text-amber-400 group-hover:gap-4 transition-all">
              Discover More <ArrowUpRight size={16} />
            </button>
          </div>
        </motion.div>

        {/* RIGHT CARD: CRUNCHY CLASSICS */}
        <motion.div
          whileHover="hover"
          className="group relative h-[340px] md:h-[400px] overflow-hidden rounded-[2.5rem] bg-stone-900 shadow-xl cursor-pointer"
        >
          {/* FULL SIZE BACKGROUND IMAGE */}
          <motion.img
            variants={{
              hover: { scale: 1.08 }
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            src={hand2}
            alt="Crunchy Classics"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
          />

          {/* GRADIENT OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

          {/* PREMIUM TAG */}
          <div className="absolute top-6 right-6 z-20 flex items-center gap-2 px-3 py-1.5 bg-amber-500 rounded-full shadow-lg shadow-amber-500/20">
            <Star size={12} className="text-black fill-black" />
            <span className="text-[9px] font-bold uppercase tracking-widest text-black">Bestseller</span>
          </div>

          {/* TEXT CONTENT */}
          <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
            <h3 className="text-2xl md:text-3xl font-serif text-white mb-1.5 leading-tight">
              Crunchy <br /> <span className="italic text-amber-400">Classics</span>
            </h3>
            <p className="text-stone-400 text-xs md:text-sm font-light max-w-[260px] leading-relaxed">
              Our world-famous Madras Mixture and traditional Ribbon Pakoda.
            </p>
            
            <button className="mt-4 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-widest text-amber-400 group-hover:gap-4 transition-all">
              Shop The Crunch <ArrowUpRight size={16} />
            </button>
          </div>
        </motion.div>

      </div>

      {/* 3. WATERMARK (Scaled Down) */}
      <div className="absolute -top-8 -left-6 opacity-[0.02] select-none pointer-events-none">
        <h1 className="text-[140px] font-serif font-bold italic tracking-tighter">Heritage</h1>
      </div>
    </section>
  );
};

export default Handpicked;