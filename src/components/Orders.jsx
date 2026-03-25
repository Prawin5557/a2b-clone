import { useApp } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Clock, CheckCircle, XCircle, ChevronRight, Hash, Calendar } from "lucide-react";

export default function Orders() {
  const { orders, setOrders, user } = useApp();

  // Helper for Status UI
  const getStatusConfig = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered": return { icon: CheckCircle, color: "text-green-600", bg: "bg-green-50", label: "Delivered" };
      case "cancelled": return { icon: XCircle, color: "text-red-600", bg: "bg-red-50", label: "Cancelled" };
      default: return { icon: Clock, color: "text-amber-600", bg: "bg-amber-50", label: "Processing" };
    }
  };

  const cancelOrder = (id) => {
    if (window.confirm("Are you sure you want to cancel this heritage order?")) {
      setOrders(orders.map(o => o.id === id ? { ...o, status: "Cancelled" } : o));
    }
  };

  // Only show orders for the logged-in user (if email is tracked)
  const myOrders = orders.filter(o => o.customerEmail === user?.email);

  return (
    <div className="min-h-screen bg-[#FDFCF7] pt-32 pb-20 px-4 md:px-10">
      <div className="max-w-5xl mx-auto">
        
        {/* HEADER SECTION */}
        <header className="mb-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl font-serif text-stone-900 mb-2">Order History</h1>
            <p className="text-stone-500 text-sm italic">Review your past selections and tradition deliveries.</p>
          </motion.div>
        </header>

        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {myOrders.length > 0 ? (
              myOrders.map((o, index) => {
                const config = getStatusConfig(o.status);
                return (
                  <motion.div
                    key={o.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative bg-white rounded-[2.5rem] border border-stone-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-500"
                  >
                    {/* TOP BAR: META INFO */}
                    <div className="bg-stone-50/50 px-8 py-5 flex flex-wrap items-center justify-between gap-4 border-b border-stone-100">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <Hash size={14} className="text-stone-400" />
                          <span className="text-xs font-mono font-bold text-stone-800">{o.id}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-stone-400" />
                          <span className="text-xs font-medium text-stone-500 uppercase tracking-wider">{o.date}</span>
                        </div>
                      </div>
                      
                      <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full ${config.bg} ${config.color}`}>
                        <config.icon size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">{config.label}</span>
                      </div>
                    </div>

                    {/* MAIN CONTENT: PRODUCTS PREVIEW */}
                    <div className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
                      <div className="flex-1">
                        <p className="text-[10px] text-stone-400 uppercase tracking-widest mb-4 font-bold">Items Purchased</p>
                        <div className="flex -space-x-4 overflow-hidden">
                          {o.items?.map((item, i) => (
                            <div key={i} className="relative w-14 h-14 rounded-2xl border-4 border-white bg-stone-100 overflow-hidden shadow-sm">
                              <img src={item.img} alt={item.name} className="w-full h-full object-cover" title={item.name} />
                            </div>
                          ))}
                          {o.items?.length > 4 && (
                            <div className="w-14 h-14 rounded-2xl border-4 border-white bg-[#3D0A12] text-white flex items-center justify-center text-xs font-bold">
                              +{o.items.length - 4}
                            </div>
                          )}
                        </div>
                        <p className="mt-4 text-sm text-stone-600 font-light">
                          {o.items?.map(i => i.name).join(", ").slice(0, 60)}...
                        </p>
                      </div>

                      <div className="text-right flex flex-col items-end gap-2">
                        <p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">Total Investment</p>
                        <p className="text-3xl font-serif text-stone-900 font-bold italic">₹{o.total}</p>
                        
                        <div className="flex gap-3 mt-4">
                          {o.status?.toLowerCase() !== "cancelled" && o.status?.toLowerCase() !== "delivered" && (
                            <button
                              onClick={() => cancelOrder(o.id)}
                              className="px-6 py-2 rounded-full border border-stone-200 text-stone-400 text-[10px] font-bold uppercase tracking-widest hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all"
                            >
                              Request Cancellation
                            </button>
                          )}
                          <button className="flex items-center gap-2 bg-stone-900 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-amber-600 transition-all">
                            View Details <ChevronRight size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="py-32 text-center bg-white rounded-[3rem] border border-dashed border-stone-200">
                <Package size={48} className="mx-auto text-stone-200 mb-6" />
                <h3 className="text-2xl font-serif text-stone-400 italic">No traditions ordered yet</h3>
                <button className="mt-8 px-10 py-4 bg-[#3D0A12] text-white rounded-full font-bold uppercase tracking-widest text-xs">Start Shopping</button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}