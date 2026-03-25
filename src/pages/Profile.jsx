import { useState } from "react";
import { useApp } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Phone, 
  MapPin, 
  LogOut, 
  Check, 
  ShieldCheck, 
  Camera,
  History,
  Save,
  Mail
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, setUser, allUsers, setAllUsers, logout } = useApp();
  const navigate = useNavigate();

  // Local state for the editable form
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleUpdate = (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate high-end server update
    setTimeout(() => {
      const updatedUser = { ...user, name, phone, address };
      
      // Update global context
      setUser(updatedUser);
      
      // Update the master list for persistence
      setAllUsers(allUsers.map(u => u.email === user.email ? updatedUser : u));
      
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] pt-32 pb-20 px-4 md:px-10">
      <div className="max-w-5xl mx-auto">
        
        {/* HEADER AREA */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-2 tracking-tight">My Profile</h1>
            <p className="text-stone-500 text-sm italic">Managing your A2B heritage membership.</p>
          </motion.div>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/orders")}
            className="flex items-center gap-3 px-6 py-2.5 rounded-full border border-stone-200 text-stone-700 text-xs font-bold uppercase tracking-widest hover:bg-[#3D0A12] hover:text-white transition-all shadow-sm"
          >
            <History size={16} /> View My Traditions
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: IDENTITY COLUMN */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-10 rounded-[3rem] border border-stone-100 shadow-sm flex flex-col items-center text-center">
              <div className="relative group">
                <div className="w-32 h-32 rounded-full bg-stone-50 border-4 border-white shadow-xl flex items-center justify-center text-4xl font-serif font-black text-[#3D0A12] overflow-hidden">
                  {user?.name ? user.name[0] : <User size={40} />}
                </div>
                <div className="absolute bottom-1 right-1 p-2.5 bg-[#3D0A12] text-white rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform">
                  <Camera size={14} />
                </div>
              </div>
              
              <h2 className="mt-6 text-2xl font-serif text-stone-900">{user?.name}</h2>
              <p className="text-[10px] text-amber-600 font-black uppercase tracking-[0.2em] mt-1">Heritage Member</p>
              
              <div className="w-full h-[1px] bg-stone-100 my-8" />
              
              <div className="w-full space-y-5 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-stone-400 uppercase tracking-widest text-[10px] font-bold">Email</span>
                  <span className="text-stone-700 font-medium">{user?.email}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-400 uppercase tracking-widest text-[10px] font-bold">Account Tier</span>
                  <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-[10px] font-black uppercase tracking-tighter">Premium</span>
                </div>
              </div>

              <button 
                onClick={logout}
                className="mt-10 flex items-center gap-2 text-red-400 hover:text-red-600 text-[11px] font-black uppercase tracking-[0.3em] transition-colors"
              >
                <LogOut size={14} /> Secure Logout
              </button>
            </div>

            <div className="bg-[#3D0A12] p-8 rounded-[2.5rem] text-white relative overflow-hidden group">
                <ShieldCheck className="absolute -right-4 -bottom-4 w-24 h-24 text-white/5 group-hover:rotate-12 transition-transform duration-700" />
                <p className="text-[10px] text-amber-400 font-bold uppercase tracking-[0.3em] mb-3">Heritage Security</p>
                <p className="text-sm font-light leading-relaxed opacity-80">Your profile details are encrypted using boutique standards for your privacy.</p>
            </div>
          </div>

          {/* RIGHT: SETTINGS FORM */}
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-10 md:p-12 rounded-[3.5rem] border border-stone-100 shadow-sm"
            >
              <form onSubmit={handleUpdate} className="space-y-10">
                
                {/* PERSONAL INFO GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.25em] text-stone-400 ml-1">Account Name</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-amber-600 transition-colors" size={18} />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-100 py-4 pl-12 pr-4 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all font-medium text-stone-800"
                        placeholder="Your Name"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.25em] text-stone-400 ml-1">Contact Phone</label>
                    <div className="relative group">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-amber-600 transition-colors" size={18} />
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-100 py-4 pl-12 pr-4 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all font-medium text-stone-800"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>
                </div>

                {/* ADDRESS BOX */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.25em] text-stone-400 ml-1">Default Delivery Address</label>
                  <div className="relative group">
                    <MapPin className="absolute left-4 top-6 text-stone-300 group-focus-within:text-amber-600 transition-colors" size={18} />
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      rows={4}
                      className="w-full bg-stone-50 border border-stone-100 py-4 pl-12 pr-4 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all font-medium text-stone-800 resize-none leading-relaxed"
                      placeholder="Street name, Building, Pincode..."
                    />
                  </div>
                </div>

                {/* ACTION BAR */}
                <div className="pt-6 border-t border-stone-50 flex items-center justify-between">
                  <AnimatePresence>
                    {showSuccess && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-green-600 font-bold text-xs uppercase tracking-widest"
                      >
                        <Check size={18} className="p-0.5 bg-green-100 rounded-full" /> Details Synchronized
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSaving}
                    className="ml-auto relative overflow-hidden group bg-stone-900 text-white px-12 py-4 rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-[#3D0A12] transition-all disabled:opacity-50"
                  >
                    <span className={isSaving ? "opacity-0" : "flex items-center gap-2"}>
                      <Save size={14} /> Update Preferences
                    </span>
                    {isSaving && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      </div>
                    )}
                  </motion.button>
                </div>

              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}