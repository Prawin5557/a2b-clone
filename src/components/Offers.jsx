import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Ticket, Zap } from "lucide-react";
import { useApp } from "../context/AppContext";

const OfferCard = ({ title, subtitle, badge, image, offer }) => {
  const { claimOffer, appliedOffer } = useApp();
  
  // --- 3D TILT LOGIC (Subtle for Full-Bleed) ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const isApplied = appliedOffer?.id === offer.id;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group w-full md:w-[48%] h-[350px] md:h-[420px] cursor-pointer"
    >
      {/* MAIN CONTAINER */}
      <div 
        style={{ transform: "translateZ(30px)" }}
        className="absolute inset-0 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl transition-all duration-700 bg-stone-900"
      >
        {/* 1. FULL DIV IMAGE */}
        <motion.img 
          src={image} 
          alt={title}
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
        />

        {/* 2. SOPHISTICATED GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-transparent" />

        {/* 3. CONTENT TOP BAR (Badges) */}
        <div className="absolute top-8 left-8 right-8 z-20 flex justify-between items-start">
          <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl text-amber-400 border border-white/10">
            <Ticket size={20} />
          </div>
          <span className="px-4 py-1.5 bg-amber-500 text-[#3D0A12] rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
            {badge}
          </span>
        </div>

        {/* 4. CONTENT BOTTOM AREA */}
        <div className="absolute bottom-10 left-10 right-10 z-20">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-serif text-3xl md:text-4xl text-white leading-tight mb-3">
              {title}
            </h3>
            <p className="text-stone-300 text-sm font-light italic mb-6 max-w-[280px]">
              {subtitle}
            </p>

            <button 
              onClick={(e) => {
                e.stopPropagation();
                claimOffer(offer);
              }}
              className={`flex items-center gap-3 px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 shadow-xl
                ${isApplied 
                  ? "bg-emerald-500 text-white" 
                  : "bg-white text-stone-900 hover:bg-amber-500 hover:text-[#3D0A12]"}`}
            >
              {isApplied ? "Privilege Secured ✓" : "Secure Privilege"}
              {!isApplied && <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />}
            </button>
          </motion.div>
        </div>

        {/* GLOSS SHIMMER EFFECT */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-1000 bg-gradient-to-tr from-white/20 via-transparent to-white/20 pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default function Offers() {
  const { offers } = useApp();
  const sectionOffers = offers.filter(o => o.type === 'section');

  return (
    sectionOffers.length > 0 && (
      <section className="relative mt-32 px-6 max-w-[1400px] mx-auto overflow-hidden">
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center gap-3 mb-4">
            <Zap size={14} className="text-amber-500 fill-amber-500" />
            <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-stone-400">Limited Privileges</span>
            <Zap size={14} className="text-amber-500 fill-amber-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 tracking-tight">
            Handpicked <span className="italic font-light text-amber-600">Delights</span>
          </h2>
          <div className="h-[1px] w-24 bg-amber-200 mt-8" />
        </div>

        {/* GRID */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col md:flex-row gap-10 perspective-[1500px] justify-center"
        >
          {sectionOffers.map((offer) => (
            <OfferCard 
              key={offer.id}
              offer={offer}
              title={offer.title}
              subtitle={offer.detail}
              badge={`${offer.percentage}% OFF`}
              image={offer.img} 
            />
          ))}
        </motion.div>
      </section>
    )
  );
}