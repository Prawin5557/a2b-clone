import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, CreditCard, ShieldCheck, ArrowRight, Truck, CheckCircle2 } from "lucide-react";

export default function Checkout() {
  const { cart, user, setOrders, setCart, orders } = useApp();
  const navigate = useNavigate();

  const [address, setAddress] = useState(user?.address || "");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const deliveryFee = subtotal > 500 ? 0 : 50;
  const total = subtotal + deliveryFee;

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) navigate("/");
  }, [cart, navigate]);

  const handlePlaceOrder = () => {
    if (!address) return alert("Please provide a delivery address.");
    
    setIsProcessing(true);

    // Simulate Payment Processing
    setTimeout(() => {
      const newOrder = {
        id: "A2B-" + Math.floor(100000 + Math.random() * 900000),
        items: cart,
        total: total,
        customerName: user?.name || "Guest",
        customerEmail: user?.email,
        address: address,
        date: new Date().toLocaleString(),
        status: "Confirmed",
        payment: paymentMethod.toUpperCase()
      };

      setOrders([newOrder, ...orders]);
      setCart([]);
      setIsProcessing(false);
      navigate("/billing");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] pt-32 pb-20 px-4 md:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* LEFT COLUMN: FORMS */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl font-serif text-stone-900 mb-2">Final Review</h1>
            <p className="text-stone-500 text-sm italic">Completing your heritage collection shipment.</p>
          </motion.div>

          {/* 1. DELIVERY SECTION */}
          <section className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                <MapPin size={20} />
              </div>
              <h3 className="text-xl font-serif text-stone-800">Delivery Destination</h3>
            </div>
            
            <textarea
              value={address}
              placeholder="Full Address (House No, Street, Landmark, Pincode)..."
              className="w-full h-32 p-5 rounded-2xl bg-stone-50 border border-stone-100 focus:border-amber-300 outline-none transition-all text-stone-700 font-medium"
              onChange={(e) => setAddress(e.target.value)}
            />
            
            <div className="flex items-center gap-2 mt-4 text-[11px] text-stone-400 uppercase tracking-widest font-bold">
              <Truck size={14} className="text-amber-500" /> 
              Estimated Delivery: 24 - 48 Hours
            </div>
          </section>

          {/* 2. PAYMENT METHOD */}
          <section className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                <CreditCard size={20} />
              </div>
              <h3 className="text-xl font-serif text-stone-800">Secure Payment</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['upi', 'card'].map((method) => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`p-5 rounded-2xl border-2 flex items-center gap-4 transition-all ${
                    paymentMethod === method 
                    ? "border-amber-500 bg-amber-50/30" 
                    : "border-stone-50 bg-stone-50/50 hover:bg-stone-50"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method ? "border-amber-500" : "border-stone-300"}`}>
                    {paymentMethod === method && <div className="w-2.5 h-2.5 bg-amber-500 rounded-full" />}
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-stone-700">
                    {method === 'upi' ? 'UPI / QR Code' : 'Credit / Debit Card'}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: STICKY SUMMARY */}
        <div className="lg:col-span-5">
          <div className="sticky top-32 bg-[#3D0A12] text-white p-10 rounded-[3rem] shadow-2xl border border-white/10">
            <h3 className="text-2xl font-serif mb-8 border-b border-white/10 pb-4">Order Summary</h3>
            
            {/* ITEM MINI LIST */}
            <div className="space-y-4 mb-8 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white/10 overflow-hidden border border-white/5">
                      <img src={item.img} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div>
                      <p className="font-medium text-stone-200">{item.name}</p>
                      <p className="text-[10px] text-stone-400 uppercase">Qty: {item.qty}</p>
                    </div>
                  </div>
                  <span className="font-serif italic text-amber-400 font-bold">₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-6 border-t border-white/10 text-sm font-light">
              <div className="flex justify-between text-stone-400">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Heritage Delivery</span>
                <span className={deliveryFee === 0 ? "text-green-400 font-bold uppercase text-[10px]" : ""}>
                  {deliveryFee === 0 ? "Complimentary" : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-3xl font-serif text-amber-400 pt-4 font-black italic">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={isProcessing}
              className="group w-full mt-10 py-5 bg-amber-500 hover:bg-amber-400 text-[#3D0A12] rounded-full font-bold uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {isProcessing ? (
                <div className="w-5 h-5 border-2 border-[#3D0A12] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>Place Order <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" /></>
              )}
            </button>

            <div className="mt-8 flex items-center justify-center gap-2 text-[10px] text-stone-500 uppercase tracking-widest">
              <ShieldCheck size={14} className="text-green-500" />
              Secure Heritage Checkout
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}