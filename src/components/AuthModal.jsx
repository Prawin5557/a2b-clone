import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, Phone, MapPin, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);
  const { setUser, allUsers, setAllUsers } = useApp();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", password: "", confirm: "" });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Admin Check
    if (form.email === "admin@gmail.com" && form.password === "admin123") {
      setUser({ name: "Administrator", email: "admin@gmail.com", role: "admin" });
      onClose();
      return;
    }

    if (isLogin) {
      const found = allUsers.find(u => u.email === form.email && u.password === form.password);
      if (found) {
        if (found.status === "banned") return alert("This account is banned.");
        setUser(found);
        onClose();
      } else alert("Invalid Credentials");
    } else {
      if (form.password !== form.confirm) return alert("Passwords do not match");
      const newUser = { ...form, role: "customer", status: "active", id: Date.now() };
      setAllUsers([...allUsers, newUser]);
      setUser(newUser);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-md">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-4xl rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row h-[600px] shadow-2xl">
        <div className="hidden md:block w-1/2 bg-[#3D0A12] p-12 text-white relative">
            <h2 className="text-4xl font-serif">Tradition <br/> <span className="italic text-amber-400">Awaits.</span></h2>
            <p className="mt-4 text-stone-300 font-light">Join the heritage family of A2B.</p>
            <img src="/logo.png" className="absolute bottom-10 left-10 h-10 brightness-200 opacity-50" />
        </div>
        <div className="w-full md:w-1/2 p-10 overflow-y-auto relative">
          <button onClick={onClose} className="absolute top-6 right-6"><X /></button>
          <h3 className="text-2xl font-serif mb-6">{isLogin ? "Login" : "Sign Up"}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && <input type="text" placeholder="Full Name" className="w-full p-3 border rounded-xl" required onChange={e => setForm({...form, name: e.target.value})} />}
            <input type="email" placeholder="Email" className="w-full p-3 border rounded-xl" required onChange={e => setForm({...form, email: e.target.value})} />
            {!isLogin && <input type="text" placeholder="Phone" className="w-full p-3 border rounded-xl" required onChange={e => setForm({...form, phone: e.target.value})} />}
            {!isLogin && <textarea placeholder="Address" className="w-full p-3 border rounded-xl" required onChange={e => setForm({...form, address: e.target.value})} />}
            <input type="password" placeholder="Password" className="w-full p-3 border rounded-xl" required onChange={e => setForm({...form, password: e.target.value})} />
            {!isLogin && <input type="password" placeholder="Confirm Password" className="w-full p-3 border rounded-xl" required onChange={e => setForm({...form, confirm: e.target.value})} />}
            <button className="w-full py-4 bg-stone-900 text-white rounded-full font-bold uppercase tracking-widest">{isLogin ? "Login" : "Create Account"}</button>
          </form>
          <button onClick={() => setIsLogin(!isLogin)} className="mt-6 text-sm text-stone-400">
            {isLogin ? "New here? Sign Up" : "Already have an account? Login"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}