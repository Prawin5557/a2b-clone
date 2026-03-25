import { useApp } from "../context/AppContext";
import { motion } from "framer-motion";
import { 
  Printer, CheckCircle, Download, 
  Hash, Calendar, MapPin, User, Phone, Receipt 
} from "lucide-react";

export default function Billing() {
  const { orders, user } = useApp(); 
  const order = orders[0];

  if (!order) return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFCF7]">
      <p className="font-serif italic text-stone-400">No recent transactions found.</p>
    </div>
  );

  const gstRate = 0.05; 
  const taxableAmount = order.total / (1 + gstRate);
  const gstAmount = order.total - taxableAmount;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative min-h-screen bg-[#FDFCF7] pt-32 pb-20 px-4 print:p-0 print:bg-white">
      <div className="max-w-4xl mx-auto">
        
        {/* SUCCESS MESSAGE - Hidden on Print */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 print:hidden"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
            <CheckCircle className="text-emerald-600" size={32} />
          </div>
          <h1 className="text-3xl font-serif text-stone-900 mb-2">Transaction Successful</h1>
          <p className="text-stone-500 text-sm">A digital copy has been generated for your records.</p>
        </motion.div>

        {/* --- MAIN TAX INVOICE CARD --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white shadow-2xl rounded-[2.5rem] border border-stone-200 overflow-hidden relative print:shadow-none print:border-stone-300 print:rounded-none"
          id="billing-card"
        >
          {/* Burgundy Strip */}
          <div className="h-3 w-full bg-[#3D0A12] print:h-2" />

          <div className="p-8 md:p-14 print:p-10">
            {/* INVOICE TOP SECTION */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12 border-b border-stone-100 pb-10">
              <div className="space-y-6">
                <img src="/logo.png" className="h-12 brightness-0 opacity-80" alt="A2B Logo" />
                <div className="space-y-1">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-600">Merchant Details</h2>
                  <p className="text-sm font-bold text-stone-800 uppercase">Adyar Ananda Bhavan Sweets</p>
                  <p className="text-xs text-stone-500 leading-relaxed max-w-[240px]">
                    No. 9, MG Road, Adyar, Chennai - 600020 <br/>
                    GSTIN: 33AAACA0000A1Z5
                  </p>
                </div>
              </div>

              <div className="text-right flex flex-col items-end gap-6">
                <div className="bg-stone-50 px-6 py-4 rounded-2xl border border-stone-100 w-full md:w-64 print:bg-white">
                   <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Tax Invoice</span>
                      <Receipt size={14} className="text-stone-300" />
                   </div>
                   <p className="text-xs font-mono font-black text-stone-800">{order.id}</p>
                   <div className="h-[1px] bg-stone-200 my-2" />
                   <p className="text-[10px] text-stone-500 font-medium">{order.date}</p>
                </div>
                <span className="px-4 py-1.5 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-100 print:bg-white">
                  Payment Confirmed
                </span>
              </div>
            </div>

            {/* CUSTOMER INFO */}
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-stone-400 flex items-center gap-2">
                    <User size={12} /> Billed To
                 </h4>
                 <div className="text-sm">
                    <p className="font-bold text-stone-900 text-lg">{order.customerName}</p>
                    <p className="text-stone-500 mt-1 font-medium italic">{user?.phone || "N/A"}</p>
                    <p className="text-stone-500">{order.customerEmail}</p>
                 </div>
              </div>
              <div className="space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-stone-400 flex items-center gap-2">
                    <MapPin size={12} /> Delivery Address
                 </h4>
                 <p className="text-xs text-stone-600 leading-relaxed italic">
                    {order.address}
                 </p>
              </div>
            </div>

            {/* ITEM TABLE */}
            <div className="mb-12">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-black uppercase tracking-widest text-stone-400 border-b-2 border-stone-100">
                    <th className="pb-4">Heritage Product</th>
                    <th className="pb-4 text-center">Qty</th>
                    <th className="pb-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-50">
                  {order.items.map((item, i) => (
                    <tr key={i}>
                      <td className="py-5">
                        <p className="font-serif text-stone-900 font-bold italic">{item.name}</p>
                      </td>
                      <td className="py-5 text-center font-mono text-sm text-stone-600">x{item.qty}</td>
                      <td className="py-5 text-right font-bold text-stone-900">₹{item.price * item.qty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* FINANCIAL SUMMARY */}
            <div className="flex flex-col items-end pt-8 border-t-2 border-stone-100">
              <div className="w-full md:w-80 space-y-3">
                <div className="flex justify-between text-sm text-stone-500">
                  <span>Gross Subtotal</span>
                  <span>₹{order.subtotal?.toFixed(2) || order.total.toFixed(2)}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-sm text-emerald-600 font-bold">
                    <span>Discount Applied</span>
                    <span>- ₹{order.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-stone-500">
                  <span>CGST / SGST (5%)</span>
                  <span>₹{gstAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-stone-100">
                  <span className="font-serif text-xl italic text-stone-800">Grand Total</span>
                  <span className="text-4xl font-serif font-black text-[#3D0A12]">₹{order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* BUTTONS - Hidden on Print */}
        <div className="flex justify-center gap-4 mt-12 print:hidden">
          <button onClick={handlePrint} className="flex items-center gap-3 px-10 py-4 bg-stone-900 text-white rounded-full font-bold uppercase text-[11px] tracking-widest hover:bg-black transition-all shadow-xl">
            <Printer size={18} /> Print Invoice
          </button>
        </div>
      </div>

      {/* ✅ ULTIMATE PRINT FIX FOR UNWANTED PAGES */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          /* 1. Hide browser headers/footers and set page size */
          @page { 
            size: A4; 
            margin: 0; 
          }
          
          /* 2. Hide everything in the app except the billing card */
          body * {
            visibility: hidden;
          }
          
          #billing-card, #billing-card * {
            visibility: visible;
          }
          
          /* 3. Position the billing card at the absolute top left */
          #billing-card {
            position: absolute;
            left: 0;
            top: 0;
            width: 100% !important;
            border: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          /* 4. Force reset heights to prevent trailing blank pages */
          html, body {
            height: auto !important;
            overflow: visible !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          /* 5. Hide Navbar, Footer and UI elements explicitly */
          nav, footer, .print\\:hidden, button {
            display: none !important;
          }
        }
      `}} />
    </div>
  );
}