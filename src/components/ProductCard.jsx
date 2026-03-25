import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useApp } from "../context/AppContext"; // 1. Import the hook

export default function ProductCard({ item }) {
  const { addToCart } = useApp(); // 2. Get the addToCart function

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-white rounded-[2rem] p-4 border border-stone-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500"
    >
      {/* 1. FULL-SIZE PRODUCT IMAGE AREA */}
      <div className="relative h-48 md:h-52 w-full overflow-hidden rounded-[1.5rem] bg-[#F9F9F7]">
        <div className="absolute inset-0 bg-black/5 z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <motion.img
          variants={{
            hover: { scale: 1.1 }
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover object-center"
        />

        {/* Floating Badge */}
        <div className="absolute top-3 left-3 z-20">
          <span className="text-[8px] font-bold tracking-[0.2em] uppercase bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-stone-100 text-stone-500 shadow-sm">
            Handcrafted
          </span>
        </div>
      </div>

      {/* 2. PRODUCT INFO */}
      <div className="mt-4 px-1 space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-base font-serif text-stone-800 leading-tight group-hover:text-amber-700 transition-colors">
            {item.name}
          </h3>
          <span className="text-[10px] font-medium text-stone-400 whitespace-nowrap ml-2">
            200g
          </span>
        </div>
        
        <p className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold">
          Traditional Recipe
        </p>
      </div>

      {/* 3. FOOTER: PRICE & ADD BUTTON */}
      <div className="flex items-center justify-between mt-5 px-1">
        <div className="flex flex-col">
          <span className="text-[10px] text-stone-400 line-through opacity-60 font-medium">₹{item.price + 40}</span>
          <p className="text-xl font-serif font-bold text-stone-900 italic">
            ₹{item.price}
          </p>
        </div>

        {/* HIGH-END ADD BUTTON */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => addToCart(item)} // 3. ADD THIS CLICK HANDLER
          className="relative z-20 overflow-hidden flex items-center gap-2 bg-stone-900 text-white pl-4 pr-3 py-2 rounded-full group/btn hover:bg-amber-600 transition-all duration-300 shadow-md"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider">Add</span>
          <div className="bg-white/20 p-1 rounded-full group-hover/btn:rotate-90 transition-transform duration-300">
            <Plus size={14} />
          </div>
        </motion.button>
      </div>

      {/* SUBTLE BORDER GLOW */}
      <div className="absolute inset-0 rounded-[2rem] border-2 border-amber-500/0 group-hover:border-amber-500/10 pointer-events-none transition-all duration-500" />
    </motion.div>
  );
}