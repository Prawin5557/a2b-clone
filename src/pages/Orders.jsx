import { useApp } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Clock, CheckCircle2, Truck, History, ChevronRight, Hash, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Orders() {
  const { orders, user } = useApp();
  const navigate = useNavigate();
  
  // Filter orders specific to this customer
  const myOrders = orders.filter(o => o.customerEmail === user?.email);

  // Status UI Helper
  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered": return "bg-green-100 text-green-700 border-green-200";
      case "Cancelled": return "bg-red-100 text-red-700 border-red-200";
      case "Confirmed": return "bg-blue-100 text-blue-700 border-blue-200";
      default: return "bg-amber-100 text-amber-700 border-amber-200";
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] pt-32 pb-20 px-4 md:px-10">
      <div className="max-w-5xl mx-auto">
        
        {/* HEADER */}
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="flex items-center gap-3 text-amber-600 mb-2">
              <History size={18} />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Purchase History</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight">My Traditions</h1>
          </motion.div>
          <div className="px-6 py-2 rounded-full bg-stone-100 text-stone-500 text-xs font-bold uppercase tracking-widest border border-stone-200">
            Total Orders: {myOrders.length}
          </div>
        </header>

        {/* ORDER LIST */}
        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {myOrders.length > 0 ? (
              myOrders.map((o, index) => (
                <motion.div
                  key={o.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-white rounded-[2.5rem] border border-stone-100 shadow-sm overflow-hidden hover:shadow-xl hover:shadow-stone-200/50 transition-all duration-500"
                >
                  {/* TOP STRIP: ID & DATE */}
                  <div className="bg-stone-50/50 px-8 py-4 flex flex-wrap justify-between items-center border-b border-stone-100 gap-4">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <Hash size={14} className="text-stone-400" />
                        <span className="text-xs font-mono font-bold text-stone-800">{o.id}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-stone-400" />
                        <span className="text-xs font-medium text-stone-500 uppercase tracking-widest">{o.date}</span>
                      </div>
                    </div>
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusStyle(o.status)}`}>
                      {o.status}
                    </span>
                  </div>

                  {/* MAIN CONTENT */}
                  <div className="p-8 flex flex-col md:flex-row items-center gap-8">
                    
                    {/* PRODUCT STACK PREVIEW */}
                    <div className="flex -space-x-6 overflow-hidden">
                      {o.items.slice(0, 3).map((item, i) => (
                        <div key={i} className="relative w-20 h-20 rounded-2xl border-4 border-white bg-stone-100 shadow-lg overflow-hidden flex-shrink-0 z-[1]">
                           <img src={item.img} className="w-full h-full object-cover" alt={item.name} />
                        </div>
                      ))}
                      {o.items.length > 3 && (
                        <div className="w-20 h-20 rounded-2xl border-4 border-white bg-[#3D0A12] text-white flex items-center justify-center text-xs font-bold z-0 shadow-lg">
                           +{o.items.length - 3}
                        </div>
                      )}
                    </div>

                    {/* ITEM DETAILS DESCRIPTION */}
                    <div className="flex-1 text-center md:text-left">
                      <p className="text-[10px] text-stone-400 uppercase font-bold tracking-widest mb-1">Package Contents</p>
                      <h4 className="text-stone-700 font-medium text-sm leading-relaxed">
                        {o.items.map(item => item.name).join(", ").slice(0, 80)}
                        {o.items.map(item => item.name).join(", ").length > 80 ? "..." : ""}
                      </h4>
                    </div>

                    {/* PRICE & ACTION */}
                    <div className="flex flex-col items-center md:items-end gap-3 min-w-[150px]">
                      <div>
                        <p className="text-[10px] text-stone-400 uppercase font-bold tracking-widest text-center md:text-right">Total Amount</p>
                        <p className="text-3xl font-serif font-black text-[#3D0A12] italic">₹{o.total}</p>
                      </div>
                      <button 
                        onClick={() => navigate("/billing")} // Can pass o.id as state if specific bill logic exists
                        className="flex items-center gap-2 bg-stone-900 text-white px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-amber-600 transition-all shadow-md"
                      >
                        Details <ChevronRight size={14} />
                      </button>
                    </div>

                  </div>
                  
                  {/* BOTTOM TRACKING LINE (Subtle UI decoration) */}
                  <div className="h-1.5 w-full bg-stone-50">
                    <div 
                      className={`h-full transition-all duration-1000 ${o.status === 'Delivered' ? 'w-full bg-green-500' : 'w-1/3 bg-amber-500'}`} 
                    />
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-stone-100">
                <Package size={48} className="mx-auto text-stone-200 mb-6" />
                <h3 className="text-2xl font-serif text-stone-400 italic">No heritage selections found.</h3>
                <button onClick={() => navigate("/")} className="mt-6 text-amber-600 font-bold uppercase tracking-widest text-xs underline">
                  Start Discovering Traditions
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}