import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Gift, Truck, ArrowRight, Sparkles } from "lucide-react";

// Replace these with your actual local image paths
import snackImage from "../assets/offer 1.png"; 
import boxImage from "../assets/offer 2.png"; 

const OfferCard = ({ icon: Icon, title, subtitle, badge, image, color }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  // High-end 3D rotation
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  // Parallax movement for the image (it moves more than the card)
  const imageX = useTransform(mouseXSpring, [-0.5, 0.5], [15, -15]);
  const imageY = useTransform(mouseYSpring, [-0.5, 0.5], [15, -15]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group w-full md:w-[48%] h-64 cursor-pointer"
    >
      {/* MAIN CARD BODY */}
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="absolute inset-0 rounded-[2.5rem] bg-white border border-stone-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-8 flex flex-col justify-between overflow-hidden transition-all group-hover:border-amber-200 group-hover:shadow-amber-900/5"
      >
        {/* BACKGROUND SHIMMER */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-gradient-to-tr from-transparent via-amber-50/40 to-transparent -translate-x-full group-hover:translate-x-full" />

        <div className="relative z-10 flex justify-between items-start">
          <div className="p-3 bg-stone-50 rounded-2xl text-stone-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-500">
            <Icon size={22} strokeWidth={1.5} />
          </div>
          <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-amber-700/60 py-1.5 px-4 border border-amber-100 rounded-full bg-white/50 backdrop-blur-sm">
            {badge}
          </span>
        </div>

        <div className="relative z-20 max-w-[60%]">
          <h3 className="font-serif text-2xl lg:text-3xl text-stone-800 leading-tight">{title}</h3>
          <p className="text-stone-500 text-xs mt-2 font-light tracking-wide uppercase">{subtitle}</p>
          
          <motion.div className="mt-4 flex items-center gap-2 text-amber-600 font-bold text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-2">
            Claim Offer <ArrowRight size={14} />
          </motion.div>
        </div>

        {/* FLOATING ITEM IMAGE (High Parallax) */}
        <motion.div 
          style={{ 
            x: imageX, 
            y: imageY, 
            translateZ: "100px", // Pushes the image "out" of the card
            filter: "drop-shadow(20px 20px 30px rgba(0,0,0,0.2))" 
          }}
          className="absolute -right-10 -bottom-6 w-56 h-56 pointer-events-none"
        >
          <img 
            src={image} 
            alt="Offer Product" 
            className="w-full h-full object-contain transform -rotate-12 group-hover:rotate-0 transition-transform duration-700"
          />
        </motion.div>

        {/* DECORATIVE AMBER GLOW BEHIND IMAGE */}
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-amber-100/40 blur-[60px] rounded-full group-hover:bg-amber-200/50 transition-colors" />
      </div>
    </motion.div>
  );
};

export default function Offers() {
  return (
    <section className="relative mt-20 px-6 max-w-[1400px] mx-auto">
      {/* ELEGANT HEADER */}
      <div className="flex flex-col items-center text-center mb-12">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex items-center gap-3 mb-2"
        >
          <Sparkles size={16} className="text-amber-500" />
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-stone-400">
            A2B Privileges
          </span>
          <Sparkles size={16} className="text-amber-500" />
        </motion.div>
        <h2 className="text-3xl md:text-4xl font-serif text-stone-900 italic">Seasonal Curations</h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex flex-col md:flex-row gap-8 perspective-[1500px]"
      >
        <OfferCard 
          icon={Gift} 
          title="Tea-Time Curator" 
          subtitle="15% Off Handpicked Savouries" 
          badge="Limited"
          image={snackImage} // Your PNG image
        />
        
        <OfferCard 
          icon={Truck} 
          title="Legacy Shipping" 
          subtitle="Complimentary Global Delivery" 
          badge="Gold Status"
          image={boxImage} // Your PNG image
        />
      </motion.div>

      {/* BACKGROUND ACCENT */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-50/30 via-transparent to-transparent -z-10" />
    </section>
  );
}