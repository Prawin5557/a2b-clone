import { useApp } from "../context/AppContext";
import { motion } from "framer-motion";
import { Printer, CheckCircle, Download, Share2, Hash, Calendar, MapPin, User } from "lucide-react";

export default function Billing() {
  const { orders, user } = useApp();
  const order = orders[0]; // Gets the most recent order

  if (!order) return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFCF7]">
      <p className="font-serif italic text-stone-400">No recent transactions found.</p>
    </div>
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] pt-32 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* SUCCESS HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 print:hidden"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <CheckCircle className="text-green-600" size={40} />
          </div>
          <h1 className="text-4xl font-serif text-stone-900 mb-2">Tradition Secured.</h1>
          <p className="text-stone-500 italic">Thank you, {order.customerName}. Your heritage selection is being prepared.</p>
        </motion.div>

        {/* MAIN INVOICE CARD */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-[2.5rem] shadow-2xl border border-stone-200 overflow-hidden relative"
        >
          {/* Decorative Top Bar */}
          <div className="h-2 w-full bg-[#3D0A12]" />

          <div className="p-8 md:p-12">
            {/* INVOICE HEADER */}
            <div className="flex flex-col md:flex-row justify-between gap-8 border-b border-stone-100 pb-10 mb-10">
              <div className="space-y-4">
                <img src="/logo.png" className="h-10 grayscale opacity-80" alt="Logo" />
                <div className="space-y-1">
                  <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-stone-400">
                    <Hash size={12} /> Invoice ID
                  </p>
                  <p className="font-mono text-sm font-bold text-stone-800">{order.id}</p>
                </div>
              </div>

              <div className="text-right space-y-4">
                <div className="space-y-1">
                  <p className="flex items-center justify-end gap-2 text-[10px] font-bold uppercase tracking-widest text-stone-400">
                    <Calendar size={12} /> Date Issued
                  </p>
                  <p className="text-sm font-medium text-stone-800">{order.date}</p>
                </div>
                <div className="space-y-1">
                  <p className="flex items-center justify-end gap-2 text-[10px] font-bold uppercase tracking-widest text-stone-400">
                    Status
                  </p>
                  <p className="text-[10px] font-black uppercase bg-green-100 text-green-700 px-3 py-1 rounded-full inline-block">
                    Paid via UPI
                  </p>
                </div>
              </div>
            </div>

            {/* CUSTOMER DETAILS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="p-6 bg-stone-50 rounded-3xl">
                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-4 flex items-center gap-2">
                   <User size={12} /> Billed To
                </p>
                <p className="font-serif text-lg text-stone-900">{order.customerName}</p>
                <p className="text-stone-500 text-xs mt-1">{order.customerEmail}</p>
              </div>
              <div className="p-6 bg-stone-50 rounded-3xl">
                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-4 flex items-center gap-2">
                   <MapPin size={12} /> Delivery Address
                </p>
                <p className="text-stone-700 text-xs leading-relaxed">
                  {order.address || "Heritage Collection, Store Pickup"}
                </p>
              </div>
            </div>

            {/* LINE ITEMS */}
            <div className="mb-12">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-bold uppercase tracking-widest text-stone-400 border-b border-stone-100">
                    <th className="pb-4">Handcrafted Item</th>
                    <th className="pb-4 text-center">Qty</th>
                    <th className="pb-4 text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-50">
                  {order?.items.map((item, i) => (
                    <tr key={i}>
                      <td className="py-5 font-serif text-stone-800 italic">{item.name}</td>
                      <td className="py-5 text-center font-mono text-stone-600 text-sm">x{item.qty}</td>
                      <td className="py-5 text-right font-bold text-stone-900">₹{item.price * item.qty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* TOTAL BREAKDOWN */}
            <div className="flex flex-col items-end gap-3 pt-6 border-t border-stone-100">
              <div className="flex justify-between w-full max-w-[240px] text-xs text-stone-400 font-medium">
                <span>Subtotal</span>
                <span>₹{order.total}</span>
              </div>
              <div className="flex justify-between w-full max-w-[240px] text-xs text-stone-400 font-medium">
                <span>Heritage Delivery</span>
                <span className="text-green-600 uppercase font-black text-[9px]">Free</span>
              </div>
              <div className="flex justify-between w-full max-w-[240px] pt-4 mt-2 border-t border-stone-100">
                <span className="font-serif text-xl italic text-stone-500">Total Investment</span>
                <span className="text-3xl font-serif font-black text-[#3D0A12]">₹{order.total}</span>
              </div>
            </div>

            {/* SIGN-OFF */}
            <div className="mt-16 text-center border-t border-dashed border-stone-200 pt-8">
               <p className="text-[10px] text-stone-300 uppercase tracking-[0.5em]">Crafted with love since 1988</p>
            </div>
          </div>

          {/* LARGE WATERMARK BACKGROUND */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none select-none -rotate-12">
            <h1 className="text-[200px] font-serif font-bold italic">A2B</h1>
          </div>
        </motion.div>

        {/* ACTIONS */}
        <div className="flex flex-wrap justify-center gap-4 mt-10 print:hidden">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-3 px-8 py-4 bg-stone-900 text-white rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-stone-800 transition-all shadow-xl"
          >
            <Printer size={16} /> Print Official Bill
          </button>
          
          <button className="flex items-center gap-3 px-8 py-4 bg-white border border-stone-200 text-stone-600 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-stone-50 transition-all shadow-sm">
            <Download size={16} /> Save as PDF
          </button>

          <button className="flex items-center gap-3 px-8 py-4 bg-white border border-stone-200 text-stone-600 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-stone-50 transition-all shadow-sm">
            <Share2 size={16} /> Share Receipt
          </button>
        </div>
      </div>

      {/* PRINT-ONLY STYLES */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body { background: white !important; }
          .print\\:hidden { display: none !important; }
          .shadow-2xl { box-shadow: none !important; }
          .border { border: 1px solid #eee !important; }
          @page { margin: 2cm; }
        }
      `}} />
    </div>
  );
}