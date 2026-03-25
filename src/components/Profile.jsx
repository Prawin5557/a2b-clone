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
  History
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, setUser, allUsers, setAllUsers, logout } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    
    // Simulate API/Persistence logic
    setTimeout(() => {
      const updatedUser = { ...user, name, phone, address };
      
      // Update global user
      setUser(updatedUser);
      
      // Update in the master user list for persistence
      setAllUsers(allUsers.map(u => u.email === user.email ? updatedUser : u));
      
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] pt-32 pb-20 px-4 md:px-10">
      <div className="max-w-4xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl font-serif text-stone-900 mb-2">My Account</h1>
            <p className="text-stone-500 text-sm italic">Manage your heritage preferences and delivery details.</p>
          </motion.div>
          
          <button 
            onClick={() => navigate("/orders")}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-stone-200 text-stone-600 text-xs font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-all"
          >
            <History size={16} /> View Order History
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: AVATAR & STATS */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-sm flex flex-col items-center text-center">
              <div className="relative group cursor-pointer">
                <div className="w-32 h-32 rounded-full bg-stone-50 border-4 border-white shadow-xl overflow-hidden flex items-center justify-center text-[#3D0A12]">
                  <User size={60} strokeWidth={1} />
                </div>
                <div className="absolute bottom-0 right-0 p-2 bg-[#3D0A12] text-white rounded-full shadow-lg group-hover:scale-110 transition-transform">
                  <Camera size={14} />
                </div>
              </div>
              
              <h2 className="mt-6 text-xl font-serif text-stone-900">{user?.name}</h2>
              <p className="text-xs text-stone-400 uppercase tracking-widest mt-1 font-bold">{user?.role || "Member"}</p>
              
              <div className="w-full h-[1px] bg-stone-100 my-6" />
              
              <div className="w-full space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-400 uppercase tracking-wider">Status</span>
                  <span className="px-2 py-1 bg-green-50 text-green-600 rounded-md font-bold">Active</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-400 uppercase tracking-wider">Member Since</span>
                  <span className="text-stone-700 font-bold">2024</span>
                </div>
              </div>

              <button 
                onClick={logout}
                className="mt-10 flex items-center gap-2 text-red-400 hover:text-red-600 text-[10px] font-black uppercase tracking-[0.2em] transition-colors"
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>

            <div className="bg-[#3D0A12] p-6 rounded-[2rem] text-white overflow-hidden relative group">
                <ShieldCheck className="absolute -right-4 -bottom-4 w-24 h-24 text-white/5 group-hover:rotate-12 transition-transform duration-700" />
                <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest mb-2">A2B Promise</p>
                <p className="text-sm font-light leading-relaxed opacity-80">Your data is secured with heritage encryption.</p>
            </div>
          </div>

          {/* RIGHT COLUMN: FORM */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-10 rounded-[3rem] border border-stone-100 shadow-sm"
            >
              <div className="space-y-8">
                
                {/* NAME INPUT */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 ml-1">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-amber-600 transition-colors" size={18} />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-100 py-4 pl-12 pr-4 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all font-medium text-stone-800"
                    />
                  </div>
                </div>

                {/* PHONE INPUT */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 ml-1">Contact Number</label>
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-amber-600 transition-colors" size={18} />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-100 py-4 pl-12 pr-4 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all font-medium text-stone-800"
                    />
                  </div>
                </div>

                {/* ADDRESS INPUT */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 ml-1">Delivery Address</label>
                  <div className="relative group">
                    <MapPin className="absolute left-4 top-6 text-stone-300 group-focus-within:text-amber-600 transition-colors" size={18} />
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      rows={4}
                      className="w-full bg-stone-50 border border-stone-100 py-4 pl-12 pr-4 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all font-medium text-stone-800 resize-none"
                    />
                  </div>
                </div>

                {/* ACTION BUTTON */}
                <div className="pt-4 flex items-center justify-between">
                  <AnimatePresence>
                    {showSuccess && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-green-600 font-bold text-xs uppercase tracking-widest"
                      >
                        <Check size={16} /> Preferences Updated
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="ml-auto relative overflow-hidden group bg-stone-900 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#3D0A12] transition-all disabled:opacity-50"
                  >
                    <span className={isSaving ? "opacity-0" : "opacity-100"}>Save Changes</span>
                    {isSaving && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                      </div>
                    )}
                  </button>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}