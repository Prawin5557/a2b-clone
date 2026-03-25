import { useApp } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Trash2, Plus, Minus, ShoppingBag, 
  ArrowRight, ShieldCheck, ArrowLeft, Tag, X  // ✅ Added X here
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQty, user, appliedOffer, setAppliedOffer } = useApp();
  const navigate = useNavigate();

  // --- CALCULATIONS ---
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discountAmount = appliedOffer ? (subtotal * appliedOffer.percentage) / 100 : 0;
  const deliveryFee = subtotal > 500 || subtotal === 0 ? 0 : 50;
  const total = subtotal - discountAmount + deliveryFee;

  // Empty State Component
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FDFCF7] pt-40 pb-20 px-6 flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="p-12 bg-white rounded-[3rem] shadow-xl border border-stone-100 max-w-md w-full"
        >
          <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-300">
            <ShoppingBag size={40} />
          </div>
          <h2 className="text-3xl font-serif text-stone-800 mb-2">Your Bag is Empty</h2>
          <p className="text-stone-500 text-sm mb-8 font-light italic">Discover our handcrafted traditions to begin your collection.</p>
          <button 
            onClick={() => navigate("/")}
            className="group flex items-center justify-center gap-2 w-full py-4 bg-stone-900 text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#3D0A12] transition-all shadow-lg"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Start Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCF7] pt-32 pb-20 px-4 md:px-10">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER SECTION */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="flex items-center gap-3 text-amber-600 mb-2">
              <ShoppingBag size={18} />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Your Selection</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight">Shopping Bag</h1>
          </motion.div>
          <p className="text-stone-400 text-sm italic font-light">{cart.length} items curated for delivery</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: ITEM LIST */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group relative bg-white p-5 md:p-6 rounded-[2.5rem] border border-stone-100 shadow-sm hover:shadow-md transition-all flex items-center gap-6"
                >
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-stone-50 rounded-3xl overflow-hidden flex-shrink-0 border border-stone-100">
                    <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.name} />
                  </div>

                  <div className="flex-1 space-y-1">
                    <h3 className="text-lg md:text-xl font-serif text-stone-800">{item.name}</h3>
                    <p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">Heritage Collection</p>
                    <p className="text-xl font-serif font-black text-[#3D0A12] pt-2">₹{item.price}</p>
                  </div>

                  <div className="flex flex-col items-center gap-2 bg-stone-50 p-1.5 rounded-2xl border border-stone-100">
                    <button 
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="p-2 hover:bg-white hover:text-amber-600 rounded-xl transition-all"
                    >
                      <Plus size={16} />
                    </button>
                    <span className="font-mono font-bold text-stone-800 text-sm">{item.qty}</span>
                    <button 
                      onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                      className="p-2 hover:bg-white hover:text-red-500 rounded-xl transition-all"
                    >
                      <Minus size={16} />
                    </button>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-3 text-stone-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* RIGHT: SUMMARY SIDEBAR */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 bg-[#3D0A12] text-white p-10 rounded-[3rem] shadow-2xl overflow-hidden relative">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-500/10 blur-[80px] rounded-full" />
              
              <h3 className="text-2xl font-serif mb-8 border-b border-white/10 pb-4 relative z-10">Order Summary</h3>
              
              <div className="space-y-5 text-sm font-light relative z-10">
                <div className="flex justify-between text-stone-400">
                  <span>Subtotal</span>
                  <span className="text-white font-medium">₹{subtotal}</span>
                </div>

                {/* ✅ DISCOUNT ROW (Fixed the X defined error) */}
                <AnimatePresence>
                  {appliedOffer && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }} 
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex justify-between items-center text-emerald-400 font-bold"
                    >
                      <div className="flex items-center gap-2">
                        <Tag size={14} />
                        <span className="text-[11px] uppercase tracking-tighter">Discount ({appliedOffer.percentage}%)</span>
                      </div>
                      <div className="flex items-center gap-2">
                         <span>- ₹{discountAmount.toFixed(0)}</span>
                         <X size={12} className="cursor-pointer text-white/40 hover:text-red-400" onClick={() => setAppliedOffer(null)} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-between text-stone-400">
                  <span>Heritage Delivery</span>
                  <span className={deliveryFee === 0 ? "text-green-400 font-bold uppercase text-[10px]" : "text-white font-medium"}>
                    {deliveryFee === 0 ? "Complimentary" : `₹${deliveryFee}`}
                  </span>
                </div>
                
                <div className="h-[1px] bg-white/10 my-6" />
                
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold mb-1">Total Amount</p>
                    <p className="text-4xl font-serif font-black text-amber-400 italic">₹{total.toFixed(0)}</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => user ? navigate("/checkout") : alert("Please sign in to proceed.")}
                className="group w-full mt-10 py-5 bg-amber-500 hover:bg-amber-400 text-[#3D0A12] rounded-full font-bold uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-3 relative z-10"
              >
                Secure Checkout 
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </button>

              <div className="mt-8 flex items-center justify-center gap-2 text-[10px] text-stone-500 uppercase tracking-widest relative z-10">
                <ShieldCheck size={14} className="text-green-500" />
                Verified Heritage Transaction
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}