import { motion } from "framer-motion";

export default function ExploreSection() {
  return (
    <section className="relative w-full py-24 overflow-hidden bg-[#FDFCF7]">
      
      {/* 1. SOPHISTICATED BACKGROUND TEXTURE */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm56-76c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z' fill='%23000' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        
        {/* 2. PREMIUM BADGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <span className="px-6 py-2 text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase text-amber-700 border border-amber-200 rounded-full bg-amber-50/50 backdrop-blur-sm shadow-sm">
            Fresh From Our Kitchen
          </span>
        </motion.div>

        {/* 3. EDITORIAL HEADING */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-serif text-neutral-900 leading-tight">
            Explore <br className="md:hidden" />
            <span className="relative inline-block text-amber-600 italic px-2">
              More Delights
              {/* Subtle underline SVG flourish */}
              <svg className="absolute -bottom-2 left-0 w-full h-2 text-amber-300 opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 0 100 5" stroke="currentColor" strokeWidth="2" fill="transparent" />
              </svg>
            </span>
          </h2>
        </motion.div>

        {/* 4. CUSTOM DIVIDER */}
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="flex items-center justify-center gap-6 mt-12 mb-8 max-w-xs mx-auto"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-amber-300" />
          <div className="text-amber-500">
            {/* Custom SVG Flourish Icon */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L14.5 9.5H22L16 14L18.5 21.5L12 17L5.5 21.5L8 14L2 9.5H9.5L12 2Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1" />
              <circle cx="12" cy="12" r="3" fill="currentColor" />
            </svg>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-amber-300" />
        </motion.div>

        {/* 5. REFINED DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-neutral-500 max-w-lg mx-auto text-base md:text-lg font-light leading-relaxed italic"
        >
          "A curated selection of traditional masterpieces, hand-crafted with recipes 
          honored for <span className="text-amber-700 font-medium not-italic">over three decades</span>."
        </motion.p>

      </div>

      {/* 6. DECORATIVE CORNER ELEMENTS */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t border-l border-amber-100/50 rounded-tl-3xl -translate-x-10 -translate-y-10" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b border-r border-amber-100/50 rounded-br-3xl translate-x-10 translate-y-10" />
    </section>
  );
}