import { useApp } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Package, Clock, CheckCircle2, Truck, 
  History, ChevronRight, Hash, Calendar, 
  ArrowLeft, ShoppingBag, Box
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Orders() {
  const { orders, user } = useApp();
  const navigate = useNavigate();
  
  // Filter orders specific to this customer
  const myOrders = orders.filter(o => o.customerEmail === user?.email);

  // Status UI Helper with Premium Color Palette
  const getStatusConfig = (status) => {
    switch (status) {
      case "Delivered": 
        return { 
          style: "bg-emerald-50 text-emerald-700 border-emerald-100", 
          icon: CheckCircle2,
          label: "Delivered"
        };
      case "Cancelled": 
        return { 
          style: "bg-red-50 text-red-700 border-red-100", 
          icon: Box,
          label: "Cancelled" 
        };
      case "Confirmed": 
        return { 
          style: "bg-blue-50 text-blue-700 border-blue-100", 
          icon: Truck,
          label: "In Transit" 
        };
      default: 
        return { 
          style: "bg-amber-50 text-amber-700 border-amber-100", 
          icon: Clock,
          label: "Preparing" 
        };
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] pt-32 pb-20 px-4 md:px-10">
      <div className="max-w-5xl mx-auto">
        
        {/* NAVIGATION & HEADER */}
        <div className="mb-12">
          <button 
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 text-stone-400 hover:text-[#3D0A12] transition-colors text-[10px] font-bold uppercase tracking-[0.2em] mb-6 group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Profile
          </button>
          
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="flex items-center gap-3 text-amber-600 mb-2">
                <History size={18} />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Boutique History</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight tracking-tight">Your Traditions</h1>
            </motion.div>
            
            <div className="flex items-center gap-3">
               <div className="px-5 py-2 rounded-full bg-white text-stone-500 text-[10px] font-bold uppercase tracking-widest border border-stone-100 shadow-sm">
                Purchases: {myOrders.length}
              </div>
            </div>
          </header>
        </div>

        {/* ORDER LIST */}
        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {myOrders.length > 0 ? (
              myOrders.map((o, index) => {
                const statusInfo = getStatusConfig(o.status);
                const StatusIcon = statusInfo.icon;
                
                return (
                  <motion.div
                    key={o.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative bg-white rounded-[2.5rem] border border-stone-100 shadow-sm overflow-hidden hover:shadow-2xl hover:shadow-stone-200/40 transition-all duration-500"
                  >
                    {/* TOP STRIP */}
                    <div className="bg-stone-50/40 px-8 py-5 flex flex-wrap justify-between items-center border-b border-stone-100 gap-4">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <Hash size={14} className="text-stone-400" />
                          <span className="text-xs font-mono font-bold text-stone-800 tracking-tighter">{o.id}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-stone-400" />
                          <span className="text-[11px] font-medium text-stone-500 uppercase tracking-widest">{o.date}</span>
                        </div>
                      </div>

                      {/* PULSING STATUS BADGE */}
                      <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border ${statusInfo.style}`}>
                        {o.status !== 'Delivered' && o.status !== 'Cancelled' && (
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-current"></span>
                          </span>
                        )}
                        <StatusIcon size={12} strokeWidth={3} />
                        <span className="text-[10px] font-black uppercase tracking-[0.1em]">{statusInfo.label}</span>
                      </div>
                    </div>

                    {/* CONTENT AREA */}
                    <div className="p-8 flex flex-col md:flex-row items-center gap-10">
                      
                      {/* LUXURY PRODUCT STACK */}
                      <div className="flex -space-x-8 hover:space-x-2 transition-all duration-500 group/stack cursor-help">
                        {o.items.slice(0, 3).map((item, i) => (
                          <motion.div 
                            key={i} 
                            whileHover={{ scale: 1.1, zIndex: 10 }}
                            className="relative w-24 h-24 rounded-[1.5rem] border-4 border-white bg-stone-50 shadow-lg overflow-hidden flex-shrink-0"
                          >
                             <img src={item.img} className="w-full h-full object-cover" alt="" />
                          </motion.div>
                        ))}
                        {o.items.length > 3 && (
                          <div className="w-24 h-24 rounded-[1.5rem] border-4 border-white bg-[#3D0A12] text-amber-400 flex items-center justify-center text-xs font-black shadow-lg">
                             +{o.items.length - 3}
                          </div>
                        )}
                      </div>

                      {/* ITEM DETAILS */}
                      <div className="flex-1 text-center md:text-left">
                        <p className="text-[10px] text-stone-400 uppercase font-bold tracking-[0.2em] mb-2">Heritage Contents</p>
                        <h4 className="text-stone-800 font-medium text-sm leading-relaxed max-w-md italic font-serif">
                          {o.items.map(item => item.name).join(", ").slice(0, 90)}
                          {o.items.map(item => item.name).join(", ").length > 90 ? "..." : ""}
                        </h4>
                      </div>

                      {/* PRICE & BILLING ACTION */}
                      <div className="flex flex-col items-center md:items-end gap-4 min-w-[180px] border-l border-stone-50 md:pl-10">
                        <div className="text-center md:text-right">
                          <p className="text-[10px] text-stone-400 uppercase font-black tracking-widest mb-1">Investment</p>
                          <p className="text-3xl font-serif font-black text-[#3D0A12]">₹{o.total}</p>
                        </div>
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => navigate("/billing")}
                          className="flex items-center gap-2 bg-stone-900 text-white px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-amber-600 transition-all shadow-xl shadow-stone-200"
                        >
                          View Receipt <ChevronRight size={14} />
                        </motion.button>
                      </div>

                    </div>
                    
                    {/* SLEEK PROGRESS TRACKER */}
                    <div className="h-1 w-full bg-stone-50">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ 
                          width: o.status === 'Delivered' ? '100%' : o.status === 'Confirmed' ? '65%' : '20%' 
                        }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className={`h-full ${o.status === 'Delivered' ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                      />
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-stone-100 shadow-inner"
              >
                <div className="w-24 h-24 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-8 text-stone-200">
                  <ShoppingBag size={48} />
                </div>
                <h3 className="text-3xl font-serif text-stone-400 italic">The archives are empty.</h3>
                <p className="text-stone-400 text-sm mt-2 mb-10">You haven't added to your heritage collection yet.</p>
                <button 
                  onClick={() => navigate("/")} 
                  className="px-12 py-4 bg-[#3D0A12] text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-black transition-all shadow-2xl"
                >
                  Explore Traditions
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}