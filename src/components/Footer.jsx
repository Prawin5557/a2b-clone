import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaArrowUp } from "react-icons/fa";
import { Mail, Phone, MapPin, ShieldCheck, Truck, RotateCcw, Lock } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <footer className="relative w-full bg-[#3D0A12] text-white overflow-hidden">
      {/* 1. SUBTLE BACKGROUND TEXTURE */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/carbon-fibre.png")` }} 
      />
      
      {/* 2. NEWSLETTER STRIP */}
      <div className="relative z-10 border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-serif text-2xl text-amber-400 italic">Join the A2B Inner Circle</h4>
            <p className="text-gray-400 text-sm mt-1 font-light tracking-wide">Exclusive heritage recipes and seasonal offers.</p>
          </div>
          <div className="flex w-full max-w-md group">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full bg-white/5 border border-white/10 px-6 py-3 rounded-l-full focus:outline-none focus:border-amber-500/50 transition-all placeholder:text-gray-500 text-sm"
            />
            <button className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 py-3 rounded-r-full transition-colors text-sm uppercase tracking-widest">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* 3. MAIN CONTENT */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
      >
        {/* COLUMN 1: BRAND STORY */}
        <motion.div variants={itemVariants} className="space-y-6">
          <img src="/logo.png" alt="A2B Logo" className="h-10 w-auto brightness-200" />
          <p className="text-gray-400 text-sm leading-relaxed font-light italic">
            "Since 1988, we have been curators of taste, preserving the soulful traditions of 
            South Indian culinary arts. Every sweet is a piece of history."
          </p>
          <div className="flex gap-4 pt-2">
            {[FaInstagram, FaFacebookF, FaTwitter, FaYoutube].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ y: -3, color: "#fbbf24" }}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:border-amber-500/50 transition-all"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* COLUMN 2: COLLECTIONS */}
        <motion.div variants={itemVariants}>
          <h3 className="text-amber-500 font-bold uppercase tracking-[0.25em] text-[10px] mb-8 underline underline-offset-[12px] decoration-white/10">The Collections</h3>
          <ul className="space-y-4 text-sm text-gray-300 font-light">
            {["Ghee Collections", "Handcrafted Savouries", "Signature Mysore Pak", "Heritage Gift Boxes", "Instant Gourmet Mixes"].map((link) => (
              <li key={link} className="group flex items-center gap-2 cursor-pointer hover:text-white transition-all duration-300">
                <span className="w-0 group-hover:w-3 h-[1px] bg-amber-500 transition-all" />
                {link}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* COLUMN 3: CONCIERGE */}
        <motion.div variants={itemVariants}>
          <h3 className="text-amber-500 font-bold uppercase tracking-[0.25em] text-[10px] mb-8 underline underline-offset-[12px] decoration-white/10">Concierge</h3>
          <ul className="space-y-4 text-sm text-gray-300 font-light">
            <li className="flex items-center gap-3 hover:text-white cursor-pointer transition-colors"><MapPin size={16} className="text-amber-500/40" /> Our Store Locator</li>
            <li className="flex items-center gap-3 hover:text-white cursor-pointer transition-colors"><Phone size={16} className="text-amber-500/40" /> +91 44 2345 6789</li>
            <li className="flex items-center gap-3 hover:text-white cursor-pointer transition-colors"><Mail size={16} className="text-amber-500/40" /> care@a2b.in</li>
            <li className="flex items-center gap-3 hover:text-white cursor-pointer transition-colors"><Lock size={16} className="text-amber-500/40" /> B2B & Gifting</li>
          </ul>
        </motion.div>

        {/* COLUMN 4: TRUST & POLICIES (Replaced App Section) */}
        <motion.div variants={itemVariants}>
          <h3 className="text-amber-500 font-bold uppercase tracking-[0.25em] text-[10px] mb-8 underline underline-offset-[12px] decoration-white/10">Our Promise</h3>
          <ul className="space-y-4 text-sm text-gray-300 font-light">
            <li className="flex items-center gap-3 hover:text-white cursor-pointer transition-colors"><ShieldCheck size={16} className="text-amber-500/40" /> Secure Payments</li>
            <li className="flex items-center gap-3 hover:text-white cursor-pointer transition-colors"><Truck size={16} className="text-amber-500/40" /> Express Shipping</li>
            <li className="flex items-center gap-3 hover:text-white cursor-pointer transition-colors"><RotateCcw size={16} className="text-amber-500/40" /> Refund Policy</li>
            <li className="flex items-center gap-3 hover:text-white cursor-pointer transition-colors"><ShieldCheck size={16} className="text-amber-500/40" /> Terms & Conditions</li>
          </ul>
        </motion.div>
      </motion.div>

      {/* 4. BOTTOM BAR */}
      <div className="relative z-10 border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-medium">
            © 2024 Adyar Ananda Bhavan. Crafted with Tradition.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold hover:text-white transition-all"
          >
            Scroll to Top
            <div className="p-2.5 rounded-full border border-white/10 group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-all">
              <FaArrowUp size={10} />
            </div>
          </button>
        </div>
      </div>

      {/* 5. LARGE WATERMARK */}
      <div className="absolute -bottom-20 -right-20 opacity-[0.02] pointer-events-none select-none">
        <h1 className="text-[320px] font-serif font-bold italic tracking-tighter">A2B</h1>
      </div>
    </footer>
  );
};

export default Footer;