import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, CreditCard, ShieldCheck, ArrowRight, 
  Truck, Tag, Zap
} from "lucide-react";

export default function Checkout() {
  const { cart, user, setOrders, setCart, orders, appliedOffer } = useApp();
  const navigate = useNavigate();

  const [address, setAddress] = useState(user?.address || "");
  const [isProcessing, setIsProcessing] = useState(false);

  // --- CALCULATIONS ---
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discountAmount = appliedOffer ? (subtotal * appliedOffer.percentage) / 100 : 0;
  const deliveryFee = subtotal > 500 ? 0 : 50;
  const total = subtotal - discountAmount + deliveryFee;

  // 1. RAZORPAY SCRIPT LOADER
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // 2. RAZORPAY PAYMENT HANDLER
  const handlePayment = async () => {
    if (!address) return alert("Please provide a delivery address.");
    
    setIsProcessing(true);

    const res = await loadRazorpayScript();

    if (!res) {
      alert("Razorpay SDK failed to load. Check your connection.");
      setIsProcessing(false);
      return;
    }

    const options = {
      key: "rzp_test_SVaNivP4EEMfII", // ✅ YOUR TEST KEY INTEGRATED
      amount: Math.round(total * 100), // Amount in paise
      currency: "INR",
      name: "Adyar Ananda Bhavan",
      description: "Heritage Sweet & Snack Purchase",
      image: "/logo.png", 
      handler: function (response) {
        // SUCCESS LOGIC
        const newOrder = {
          id: response.razorpay_payment_id, 
          items: cart,
          subtotal: subtotal,
          discount: discountAmount,
          total: total,
          customerName: user?.name || "Premium Member",
          customerEmail: user?.email,
          address: address,
          date: new Date().toLocaleString(),
          status: "Confirmed",
          paymentId: response.razorpay_payment_id
        };

        setOrders([newOrder, ...orders]);
        setCart([]); // Clear Bag
        setIsProcessing(false);
        navigate("/billing"); // Go to Receipt
      },
      prefill: {
        name: user?.name || "",
        email: user?.email || "",
        contact: user?.phone || "",
      },
      theme: {
        color: "#3D0A12", // Heritage Burgundy theme
      },
      modal: {
        ondismiss: function() {
            setIsProcessing(false);
        }
      }
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  useEffect(() => {
    if (cart.length === 0) navigate("/");
  }, [cart, navigate]);

  return (
    <div className="min-h-screen bg-[#FDFCF7] pt-32 pb-20 px-4 md:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* LEFT: DELIVERY FORM */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl font-serif text-stone-900 mb-2 tracking-tight">Checkout</h1>
            <p className="text-stone-500 text-sm italic">You are one step away from tradition.</p>
          </motion.div>

          <section className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                <MapPin size={20} />
              </div>
              <h3 className="text-xl font-serif text-stone-800">Shipment Details</h3>
            </div>
            
            <textarea
              value={address}
              placeholder="Full Delivery Address..."
              className="w-full h-32 p-5 rounded-2xl bg-stone-50 border border-stone-100 focus:border-amber-300 outline-none transition-all text-stone-700 font-medium leading-relaxed"
              onChange={(e) => setAddress(e.target.value)}
            />
            
            <div className="flex items-center gap-2 mt-4 text-[11px] text-stone-400 uppercase tracking-[0.2em] font-bold">
              <Truck size={14} className="text-amber-500" /> 
              Expected Delivery: 24 - 48 Hours
            </div>
          </section>

          <section className="bg-stone-100/50 p-8 rounded-[2.5rem] border border-stone-200 border-dashed flex items-center justify-between">
            <div className="flex items-center gap-3">
               <CreditCard className="text-stone-400" />
               <p className="text-sm font-medium text-stone-500 italic">Secure Payment via Razorpay Gateway</p>
            </div>
            <ShieldCheck size={20} className="text-green-500" />
          </section>
        </div>

        {/* RIGHT: SUMMARY PANEL */}
        <div className="lg:col-span-5">
          <div className="sticky top-32 bg-[#3D0A12] text-white p-10 rounded-[3rem] shadow-2xl border border-white/10 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-500/10 blur-[80px] rounded-full" />

            <h3 className="text-2xl font-serif mb-8 border-b border-white/10 pb-4 relative z-10 text-amber-400">Order Summary</h3>
            
            <div className="relative z-10 space-y-4 mb-8 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-sm font-light">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white/5 overflow-hidden border border-white/5">
                      <img src={item.img} className="w-full h-full object-cover" alt="" />
                    </div>
                    <span>{item.name} <span className="text-stone-500 ml-1">x{item.qty}</span></span>
                  </div>
                  <span className="font-serif italic text-amber-200">₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <div className="relative z-10 space-y-4 pt-6 border-t border-white/10 text-sm font-light">
              <div className="flex justify-between text-stone-400">
                <span>Items Subtotal</span>
                <span>₹{subtotal.toFixed(0)}</span>
              </div>

              <AnimatePresence>
                {appliedOffer && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex justify-between text-emerald-400 font-bold">
                    <div className="flex items-center gap-2"><Tag size={14} /><span>Savings ({appliedOffer.percentage}%)</span></div>
                    <span>- ₹{discountAmount.toFixed(0)}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-between text-stone-400">
                <span>Shipping Fee</span>
                <span className={deliveryFee === 0 ? "text-green-400 font-bold uppercase text-[10px]" : ""}>
                  {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                </span>
              </div>

              <div className="flex justify-between text-3xl font-serif text-amber-400 pt-6 font-black italic">
                <span>Total</span>
                <span>₹{total.toFixed(0)}</span>
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={isProcessing}
              className="relative z-10 group w-full mt-10 py-5 bg-amber-500 hover:bg-amber-400 text-[#3D0A12] rounded-full font-bold uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-3 disabled:opacity-70 shadow-xl"
            >
              {isProcessing ? (
                <div className="w-5 h-5 border-2 border-[#3D0A12] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>Pay & Finalize <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" /></>
              )}
            </button>

            <div className="relative z-10 mt-8 flex items-center justify-center gap-2 text-[10px] text-stone-500 uppercase tracking-widest">
              <ShieldCheck size={14} className="text-green-500" />
              Verified Encrypted Payment
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}