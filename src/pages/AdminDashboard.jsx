import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';
import { 
  LayoutDashboard, ShoppingBasket, Users, Package, 
  TrendingUp, Plus, Trash2, Edit3, Ban, CheckCircle, 
  Clock, XCircle, Search, DollarSign, Upload, Ticket, Percent, Tag, Image as ImageIcon
} from "lucide-react";
import { useApp } from "../context/AppContext";

export default function AdminDashboard() {
  const { 
    orders, setOrders, allUsers, setAllUsers, 
    products, setProducts, offers, setOffers 
  } = useApp();

  const [activeTab, setActiveTab] = useState("overview");
  
  // Modals Toggle States
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [isAddingOffer, setIsAddingOffer] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingOffer, setEditingOffer] = useState(null);

  // --- ANALYTICS ---
  const turnover = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrders = orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length;
  const chartData = [
    { name: 'Mon', revenue: 4000 }, { name: 'Tue', revenue: 3000 },
    { name: 'Wed', revenue: 2000 }, { name: 'Thu', revenue: 2780 },
    { name: 'Fri', revenue: 1890 }, { name: 'Sat', revenue: 2390 },
    { name: 'Sun', revenue: 3490 },
  ];

  // --- 1. PRODUCT MANAGEMENT (CRUD) ---
  const [newProduct, setNewProduct] = useState({ name: "", price: "", category: "sweets", weight: "200g", img: "" });
  const handleAddProduct = (e) => {
    e.preventDefault();
    setProducts([...products, { ...newProduct, id: Date.now(), price: Number(newProduct.price) }]);
    setIsAddingProduct(false);
  };
  const handleUpdateProduct = (e) => {
    e.preventDefault();
    setProducts(products.map(p => p.id === editingProduct.id ? editingProduct : p));
    setEditingProduct(null);
  };
  const deleteProduct = (id) => {
    if(window.confirm("Remove this product?")) setProducts(products.filter(p => p.id !== id));
  };

  // --- 2. OFFER MANAGEMENT (CRUD) ---
  const [newOffer, setNewOffer] = useState({ title: "", detail: "", percentage: "", img: "", type: "section" });
  
  const handleAddOffer = (e) => {
    e.preventDefault();
    setOffers([...offers, { ...newOffer, id: Date.now() }]);
    setIsAddingOffer(false);
    setNewOffer({ title: "", detail: "", percentage: "", img: "", type: "section" });
  };

  const handleUpdateOffer = (e) => {
    e.preventDefault();
    setOffers(offers.map(o => o.id === editingOffer.id ? editingOffer : o));
    setEditingOffer(null);
  };

  const deleteOffer = (id) => {
    if(window.confirm("Delete this offer?")) setOffers(offers.filter(o => o.id !== id));
  };

  // --- 3. ORDER & USER ACTIONS ---
  const updateOrderStatus = (id, status) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  const toggleUserBan = (id) => setAllUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'banned' : 'active' } : u));

  return (
    <div className="min-h-screen bg-[#F9F8F3] flex">
      
      {/* SIDE NAVIGATION */}
      <aside className="w-72 bg-[#3D0A12] text-white fixed h-full p-8 z-50">
        <div className="mb-12">
            <img src="/logo.png" className="h-10 brightness-200" alt="A2B" />
            <p className="text-amber-400 text-[10px] font-bold tracking-[0.3em] uppercase mt-4">Command Center</p>
        </div>
        <nav className="space-y-2">
            {[
                { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                { id: 'menu', label: 'Menu Items', icon: ShoppingBasket },
                { id: 'offers', label: 'Offer Manager', icon: Ticket },
                { id: 'orders', label: 'Orders', icon: Package },
                { id: 'users', label: 'Customers', icon: Users },
            ].map((item) => (
                <button key={item.id} onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-sm
                    ${activeTab === item.id ? "bg-amber-500 text-[#3D0A12] shadow-lg" : "hover:bg-white/5 text-stone-400"}`}>
                    <item.icon size={18} /> {item.label}
                </button>
            ))}
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 ml-72 p-12">
        <header className="flex justify-between items-center mb-12">
            <h1 className="text-4xl font-serif text-stone-900 capitalize tracking-tight">{activeTab} Control</h1>
            <div className="px-6 py-3 bg-white rounded-full border shadow-sm flex items-center gap-3">
                <Clock size={16} className="text-amber-600" />
                <span className="text-sm font-bold text-stone-700">{new Date().toLocaleDateString()}</span>
            </div>
        </header>

        <AnimatePresence mode="wait">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
                    <div className="grid grid-cols-4 gap-6">
                        <StatCard label="Total Turnover" value={`₹${turnover.toLocaleString()}`} icon={DollarSign} color="bg-emerald-50 text-emerald-600" trend="+12%" />
                        <StatCard label="Total Orders" value={orders.length} icon={Package} color="bg-blue-50 text-blue-600" trend="+5%" />
                        <StatCard label="Active Offers" value={offers.length} icon={Tag} color="bg-amber-50 text-amber-600" trend="Live" />
                        <StatCard label="Customer Base" value={allUsers.length} icon={Users} color="bg-purple-50 text-purple-600" trend="+18%" />
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-[2rem] border shadow-sm">
                            <h3 className="font-serif text-xl mb-6">Revenue Growth</h3>
                            <div className="h-64"><ResponsiveContainer><AreaChart data={chartData}><Area type="monotone" dataKey="revenue" stroke="#D97706" fill="#FDE68A" /></AreaChart></ResponsiveContainer></div>
                        </div>
                        <div className="bg-white p-8 rounded-[2rem] border shadow-sm">
                            <h3 className="font-serif text-xl mb-6">Order Volume</h3>
                            <div className="h-64"><ResponsiveContainer><BarChart data={chartData}><Bar dataKey="revenue" fill="#3D0A12" radius={[10, 10, 0, 0]} /></BarChart></ResponsiveContainer></div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* MENU MANAGEMENT */}
            {activeTab === 'menu' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-serif">Product Inventory</h2>
                        <button onClick={() => setIsAddingProduct(true)} className="flex items-center gap-2 bg-[#3D0A12] text-white px-6 py-3 rounded-full font-bold text-xs hover:bg-amber-600 transition-all"><Plus size={18}/> Add Product</button>
                    </div>
                    <div className="grid grid-cols-4 gap-6">
                        {products.map(p => (
                            <div key={p.id} className="bg-white p-6 rounded-[2rem] border shadow-sm group relative">
                                <div className="h-40 w-full rounded-2xl bg-stone-50 overflow-hidden mb-4 relative">
                                    <img src={p.img} className="w-full h-full object-cover" alt="" />
                                    <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                        <button onClick={() => setEditingProduct(p)} className="p-2 bg-white text-amber-600 rounded-xl shadow-md hover:bg-amber-600 hover:text-white transition-all"><Edit3 size={16}/></button>
                                        <button onClick={() => deleteProduct(p.id)} className="p-2 bg-white text-red-500 rounded-xl shadow-md hover:bg-red-500 hover:text-white transition-all"><Trash2 size={16}/></button>
                                    </div>
                                </div>
                                <h4 className="font-serif text-lg">{p.name}</h4>
                                <div className="flex justify-between mt-4 items-center"><span className="text-amber-600 font-bold">₹{p.price}</span><span className="text-[10px] uppercase font-black text-stone-400">{p.weight}</span></div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* OFFER MANAGER (Popups & Sections) */}
            {activeTab === 'offers' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-serif text-stone-800">Seasonal Promotions</h2>
                        <button onClick={() => setIsAddingOffer(true)} className="flex items-center gap-2 bg-[#3D0A12] text-white px-6 py-3 rounded-full font-bold text-xs uppercase hover:bg-amber-600 transition-all shadow-lg"><Plus size={18}/> Create New Offer</button>
                    </div>
                    <div className="grid grid-cols-3 gap-6">
                        {offers.map(offer => (
                            <div key={offer.id} className="bg-white p-6 rounded-[2.5rem] border shadow-sm group relative overflow-hidden flex flex-col justify-between">
                                <div>
                                    <div className="absolute top-4 left-4 z-10">
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${offer.type === 'popup' ? 'bg-purple-100 text-purple-700 border-purple-200' : 'bg-amber-100 text-amber-700 border-amber-200'}`}>
                                            {offer.type === 'popup' ? 'Welcome Modal' : 'In-Page Section'}
                                        </span>
                                    </div>
                                    <div className="h-44 w-full rounded-3xl bg-stone-50 overflow-hidden mb-6 relative">
                                        <img src={offer.img} className="w-full h-full object-cover" alt="" />
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                            <button onClick={() => setEditingOffer(offer)} className="p-3 bg-white text-amber-600 rounded-full hover:bg-amber-600 hover:text-white transition-all shadow-lg"><Edit3 size={18}/></button>
                                            <button onClick={() => deleteOffer(offer.id)} className="p-3 bg-white text-red-500 rounded-full hover:bg-red-500 transition-all shadow-lg"><Trash2 size={18}/></button>
                                        </div>
                                    </div>
                                    <h3 className="font-serif text-xl mb-1 text-stone-900">{offer.title}</h3>
                                    <p className="text-stone-500 text-xs italic mb-4 leading-relaxed line-clamp-2">"{offer.detail}"</p>
                                </div>
                                <div className="flex items-center gap-2 text-emerald-600 font-black text-sm pt-4 border-t border-stone-50">
                                    <Percent size={14}/> {offer.percentage}% Heritage Discount
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* ORDER PIPELINE */}
            {activeTab === 'orders' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[2.5rem] border shadow-sm overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-stone-50 text-stone-400 text-[10px] uppercase tracking-[0.2em] border-b">
                            <tr><th className="px-8 py-5">Order ID</th><th className="py-5">Customer</th><th className="py-5">Amount</th><th className="py-5">Status</th><th className="px-8 py-5 text-right">Actions</th></tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-stone-50">
                            {orders.map(o => (
                                <tr key={o.id} className="hover:bg-stone-50/50 transition-colors">
                                    <td className="px-8 py-6 font-mono font-bold text-stone-400">{o.id}</td>
                                    <td><p className="font-bold">{o.customerName}</p><p className="text-xs text-stone-400">{o.customerEmail}</p></td>
                                    <td className="font-serif font-bold italic">₹{o.total}</td>
                                    <td><span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${o.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>{o.status}</span></td>
                                    <td className="px-8 py-6 text-right flex justify-end gap-2">
                                        <button onClick={() => updateOrderStatus(o.id, 'Confirmed')} className="p-2 bg-stone-100 rounded-lg hover:bg-amber-500 transition-all"><CheckCircle size={16}/></button>
                                        <button onClick={() => updateOrderStatus(o.id, 'Delivered')} className="p-2 bg-stone-100 rounded-lg hover:bg-green-600 transition-all"><Package size={16}/></button>
                                        <button onClick={() => updateOrderStatus(o.id, 'Cancelled')} className="p-2 bg-stone-100 rounded-lg hover:bg-red-500 transition-all"><XCircle size={16}/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>
            )}

            {/* CUSTOMER BASE */}
            {activeTab === 'users' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-3 gap-6">
                    {allUsers.map(u => (
                        <div key={u.id} className="bg-white p-8 rounded-[2.5rem] border shadow-sm flex flex-col justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center text-xl font-serif uppercase text-[#3D0A12]">{u.name[0]}</div>
                                <div><p className="font-bold">{u.name}</p><p className="text-xs text-stone-400">{u.email}</p></div>
                            </div>
                            <div className="mt-8 flex justify-between items-center pt-6 border-t border-stone-50">
                                <span className={`text-[10px] font-black uppercase ${u.status === 'banned' ? 'text-red-500' : 'text-green-500'}`}>{u.status}</span>
                                <button onClick={() => toggleUserBan(u.id)} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase border transition-all ${u.status === 'active' ? "bg-red-50 text-red-500 border-red-100" : "bg-green-50 text-green-500 border-green-100"}`}>{u.status === 'active' ? 'Ban Customer' : 'Re-Activate'}</button>
                            </div>
                        </div>
                    ))}
                </motion.div>
            )}

        </AnimatePresence>
      </main>

      {/* --- ALL MODALS --- */}
      <AnimatePresence>
        {/* ADD PRODUCT */}
        {isAddingProduct && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-xl rounded-[3rem] p-12 shadow-2xl">
                    <div className="flex justify-between mb-8"><h3 className="text-3xl font-serif">Add New Product</h3><button onClick={() => setIsAddingProduct(false)}><XCircle className="text-stone-300" /></button></div>
                    <form onSubmit={handleAddProduct} className="space-y-4">
                        <input type="text" placeholder="Name" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" required onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                        <input type="number" placeholder="Price (₹)" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" required onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
                        <input type="text" placeholder="Image URL (e.g. /assets/mysorepak.png)" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" onChange={e => setNewProduct({...newProduct, img: e.target.value})} />
                        <button type="submit" className="w-full py-5 bg-[#3D0A12] text-white rounded-full font-bold uppercase tracking-widest shadow-xl">Finalize Product</button>
                    </form>
                </motion.div>
            </div>
        )}

        {/* EDIT PRODUCT */}
        {editingProduct && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-xl rounded-[3rem] p-12 shadow-2xl">
                    <div className="flex justify-between mb-8"><h3 className="text-3xl font-serif">Edit {editingProduct.name}</h3><button onClick={() => setEditingProduct(null)}><XCircle className="text-stone-300" /></button></div>
                    <form onSubmit={handleUpdateProduct} className="space-y-4">
                        <input type="text" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} />
                        <input type="number" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" value={editingProduct.price} onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})} />
                        <input type="text" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" value={editingProduct.img} onChange={e => setEditingProduct({...editingProduct, img: e.target.value})} />
                        <button type="submit" className="w-full py-5 bg-stone-900 text-white rounded-full font-bold uppercase tracking-widest shadow-xl">Update Masterpiece</button>
                    </form>
                </motion.div>
            </div>
        )}

        {/* ADD OFFER */}
        {isAddingOffer && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-xl rounded-[3rem] p-12 shadow-2xl">
                    <div className="flex justify-between mb-8"><h3 className="text-3xl font-serif font-black">New Seasonal Offer</h3><button onClick={() => setIsAddingOffer(false)}><XCircle className="text-stone-300" /></button></div>
                    <form onSubmit={handleAddOffer} className="space-y-4">
                        <input type="text" placeholder="Offer Title" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" required onChange={e => setNewOffer({...newOffer, title: e.target.value})} />
                        <textarea placeholder="Detail Description" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" required onChange={e => setNewOffer({...newOffer, detail: e.target.value})} />
                        <div className="grid grid-cols-2 gap-4">
                            <input type="number" placeholder="Percentage (%)" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" required onChange={e => setNewOffer({...newOffer, percentage: e.target.value})} />
                            <select className="w-full p-4 bg-stone-50 border rounded-2xl outline-none" onChange={e => setNewOffer({...newOffer, type: e.target.value})}>
                                <option value="section">In-Page Section</option>
                                <option value="popup">Welcome Modal</option>
                            </select>
                        </div>
                        <input type="text" placeholder="Image Path" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" onChange={e => setNewOffer({...newOffer, img: e.target.value})} />
                        <button type="submit" className="w-full py-5 bg-[#3D0A12] text-white rounded-full font-bold uppercase tracking-widest shadow-xl">Activate Promotion</button>
                    </form>
                </motion.div>
            </div>
        )}

        {/* EDIT OFFER */}
        {editingOffer && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-xl rounded-[3rem] p-12 shadow-2xl">
                    <div className="flex justify-between mb-8"><h3 className="text-3xl font-serif font-black">Edit Promotion</h3><button onClick={() => setEditingOffer(null)}><XCircle className="text-stone-300" /></button></div>
                    <form onSubmit={handleUpdateOffer} className="space-y-4">
                        <input type="text" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" value={editingOffer.title} onChange={e => setEditingOffer({...editingOffer, title: e.target.value})} />
                        <textarea className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" value={editingOffer.detail} onChange={e => setEditingOffer({...editingOffer, detail: e.target.value})} />
                        <div className="grid grid-cols-2 gap-4">
                            <input type="number" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" value={editingOffer.percentage} onChange={e => setEditingOffer({...editingOffer, percentage: e.target.value})} />
                            <select className="w-full p-4 bg-stone-50 border rounded-2xl outline-none" value={editingOffer.type} onChange={e => setEditingOffer({...editingOffer, type: e.target.value})}>
                                <option value="section">In-Page Section</option>
                                <option value="popup">Welcome Modal</option>
                            </select>
                        </div>
                        <input type="text" className="w-full p-4 bg-stone-50 border rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" value={editingOffer.img} onChange={e => setEditingOffer({...editingOffer, img: e.target.value})} />
                        <button type="submit" className="w-full py-5 bg-stone-900 text-white rounded-full font-bold uppercase tracking-widest shadow-xl">Update Offer Details</button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </div>
  );
}

const StatCard = ({ label, value, icon: Icon, color, trend }) => (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border relative group overflow-hidden">
        <div className={`p-4 rounded-2xl ${color} w-fit mb-6`}><Icon size={24} /></div>
        <p className="text-stone-400 text-[10px] font-bold uppercase tracking-[0.2em]">{label}</p>
        <div className="flex items-baseline gap-4 mt-2"><h2 className="text-3xl font-serif text-stone-900">{value}</h2><span className="text-[10px] font-black text-green-500">{trend}</span></div>
    </div>
);