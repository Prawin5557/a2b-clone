import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area 
} from 'recharts';
import { 
  LayoutDashboard, ShoppingBasket, Users, Package, 
  TrendingUp, Plus, Trash2, Edit3, Ban, CheckCircle, 
  Clock, XCircle, Search, DollarSign, Upload, Percent
} from "lucide-react";
import { useApp } from "../context/AppContext";

export default function AdminDashboard() {
  const { orders, setOrders, allUsers, setAllUsers, products, setProducts } = useApp();
  const [activeTab, setActiveTab] = useState("overview");
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  
  // NEW: State for editing
  const [editingProduct, setEditingProduct] = useState(null);

  // --- ANALYTICS CALCULATIONS ---
  const turnover = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrders = orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length;
  const chartData = [
    { name: 'Mon', revenue: 4000 }, { name: 'Tue', revenue: 3000 },
    { name: 'Wed', revenue: 2000 }, { name: 'Thu', revenue: 2780 },
    { name: 'Fri', revenue: 1890 }, { name: 'Sat', revenue: 2390 },
    { name: 'Sun', revenue: 3490 },
  ];

  // --- PRODUCT MANAGEMENT ---
  const [newProduct, setNewProduct] = useState({ name: "", price: "", category: "sweets", weight: "200g", img: "" });
  
  const handleAddProduct = (e) => {
    e.preventDefault();
    const id = Date.now();
    setProducts([...products, { ...newProduct, id, price: Number(newProduct.price) }]);
    setNewProduct({ name: "", price: "", category: "sweets", weight: "200g", img: "" });
    setIsAddingProduct(false);
  };

  // NEW: Handle Update Logic
  const handleUpdateProduct = (e) => {
    e.preventDefault();
    setProducts(products.map(p => p.id === editingProduct.id ? editingProduct : p));
    setEditingProduct(null);
  };

  const deleteProduct = (id) => {
    if(window.confirm("Remove this product from the menu?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  // --- ORDER MANAGEMENT ---
  const updateOrderStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  // --- USER MANAGEMENT ---
  const toggleUserBan = (id) => {
    setAllUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'banned' : 'active' } : u));
  };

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
                { id: 'menu', label: 'Menu Management', icon: ShoppingBasket },
                { id: 'orders', label: 'Order Pipeline', icon: Package },
                { id: 'users', label: 'Customer Base', icon: Users },
            ].map((item) => (
                <button 
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-sm tracking-wide
                    ${activeTab === item.id ? "bg-amber-500 text-[#3D0A12] shadow-xl shadow-amber-900/20" : "hover:bg-white/5 text-stone-400"}`}
                >
                    <item.icon size={18} /> {item.label}
                </button>
            ))}
        </nav>

        <div className="absolute bottom-10 left-8 right-8 p-6 rounded-3xl bg-white/5 border border-white/10">
            <p className="text-xs text-stone-400">Logged in as</p>
            <p className="font-serif italic text-amber-400">Head Administrator</p>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 ml-72 p-12">
        
        {/* TOP STATS BAR */}
        <header className="flex justify-between items-center mb-12">
            <div>
                <h1 className="text-4xl font-serif text-stone-900 capitalize">{activeTab.replace('-', ' ')}</h1>
                <p className="text-stone-500 text-sm italic">Manage your heritage business with precision.</p>
            </div>
            <div className="flex gap-4">
                <div className="px-6 py-3 bg-white rounded-full border border-stone-100 shadow-sm flex items-center gap-3">
                    <Clock size={16} className="text-amber-600" />
                    <span className="text-sm font-bold text-stone-700">{new Date().toLocaleDateString()}</span>
                </div>
            </div>
        </header>

        {/* --- DYNAMIC TAB CONTENT --- */}
        <AnimatePresence mode="wait">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
                <motion.div key="overview" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <StatCard label="Total Turnover" value={`₹${turnover.toLocaleString()}`} icon={DollarSign} color="bg-emerald-50 text-emerald-600" trend="+12%" />
                        <StatCard label="Total Orders" value={orders.length} icon={Package} color="bg-blue-50 text-blue-600" trend="+5%" />
                        <StatCard label="Active Orders" value={activeOrders} icon={Clock} color="bg-amber-50 text-amber-600" trend="Live" />
                        <StatCard label="Customer base" value={allUsers.length} icon={Users} color="bg-purple-50 text-purple-600" trend="+18%" />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100">
                            <h3 className="text-xl font-serif mb-8 flex items-center gap-2"><TrendingUp size={20} className="text-amber-500"/> Revenue Analytics</h3>
                            <div className="h-72">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData}>
                                        <defs>
                                            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#D97706" stopOpacity={0.3}/>
                                                <stop offset="95%" stopColor="#D97706" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#A8A29E'}} />
                                        <YAxis hide />
                                        <Tooltip contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                                        <Area type="monotone" dataKey="revenue" stroke="#D97706" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100">
                            <h3 className="text-xl font-serif mb-8 flex items-center gap-2"><Package size={20} className="text-amber-500"/> Order Volume</h3>
                            <div className="h-72">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#A8A29E'}} />
                                        <Bar dataKey="revenue" fill="#3D0A12" radius={[10, 10, 0, 0]} barSize={40} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* MENU MANAGEMENT TAB */}
            {activeTab === 'menu' && (
                <motion.div key="menu" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-serif">Product Inventory</h2>
                        <button onClick={() => setIsAddingProduct(true)} className="flex items-center gap-2 bg-[#3D0A12] text-white px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-amber-600 transition-all">
                            <Plus size={18}/> Add New Product
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map(p => (
                            <div key={p.id} className="bg-white p-6 rounded-[2rem] border border-stone-100 shadow-sm group relative">
                                <div className="h-40 w-full rounded-2xl bg-stone-50 overflow-hidden mb-4 relative">
                                    <img src={p.img} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt={p.name} />
                                    
                                    {/* UPDATED: ACTION OVERLAY FOR EDIT/DELETE */}
                                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all z-10">
                                        <button onClick={() => setEditingProduct(p)} className="p-2 bg-white text-amber-600 rounded-xl shadow-lg hover:bg-amber-600 hover:text-white transition-all">
                                            <Edit3 size={16}/>
                                        </button>
                                        <button onClick={() => deleteProduct(p.id)} className="p-2 bg-white text-red-500 rounded-xl shadow-lg hover:bg-red-500 hover:text-white transition-all">
                                            <Trash2 size={16}/>
                                        </button>
                                    </div>
                                </div>
                                <h4 className="font-serif text-lg text-stone-800">{p.name}</h4>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-amber-600 font-bold">₹{p.price}</span>
                                    <span className="text-[10px] uppercase font-black text-stone-400 tracking-widest">{p.weight}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* ORDER PIPELINE TAB */}
            {activeTab === 'orders' && (
                <motion.div key="orders" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[2.5rem] border border-stone-100 overflow-hidden shadow-sm">
                    <table className="w-full text-left">
                        <thead className="bg-stone-50 text-stone-400 text-[10px] uppercase tracking-[0.2em] border-b border-stone-100">
                            <tr>
                                <th className="px-8 py-5">Order ID</th>
                                <th className="py-5">Customer</th>
                                <th className="py-5">Amount</th>
                                <th className="py-5">Status</th>
                                <th className="px-8 py-5 text-right">Pipeline Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-stone-50">
                            {orders.map(o => (
                                <tr key={o.id} className="hover:bg-stone-50/50 transition-colors">
                                    <td className="px-8 py-6 font-mono font-bold text-stone-400">{o.id}</td>
                                    <td>
                                        <p className="font-bold text-stone-800">{o.customerName}</p>
                                        <p className="text-xs text-stone-400">{o.customerEmail}</p>
                                    </td>
                                    <td className="font-serif font-bold">₹{o.total}</td>
                                    <td>
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest
                                        ${o.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                                            {o.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => updateOrderStatus(o.id, 'Confirmed')} className="p-2 bg-stone-100 rounded-lg hover:bg-amber-500 hover:text-white transition-all"><CheckCircle size={16}/></button>
                                            <button onClick={() => updateOrderStatus(o.id, 'Delivered')} className="p-2 bg-stone-100 rounded-lg hover:bg-green-600 hover:text-white transition-all"><Package size={16}/></button>
                                            <button onClick={() => updateOrderStatus(o.id, 'Cancelled')} className="p-2 bg-stone-100 rounded-lg hover:bg-red-500 hover:text-white transition-all"><XCircle size={16}/></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>
            )}

            {/* CUSTOMER BASE TAB */}
            {activeTab === 'users' && (
                <motion.div key="users" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {allUsers.map(u => (
                        <div key={u.id} className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-sm flex flex-col justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center text-xl font-serif uppercase text-[#3D0A12]">{u.name[0]}</div>
                                <div>
                                    <p className="font-bold text-stone-800">{u.name}</p>
                                    <p className="text-xs text-stone-400">{u.email}</p>
                                </div>
                            </div>
                            <div className="mt-8 flex justify-between items-center pt-6 border-t border-stone-50">
                                <span className={`text-[10px] font-black uppercase tracking-widest ${u.status === 'banned' ? 'text-red-500' : 'text-green-500'}`}>{u.status}</span>
                                <button 
                                    onClick={() => toggleUserBan(u.id)}
                                    className={`flex items-center gap-2 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all
                                    ${u.status === 'active' ? "bg-red-50 text-red-500 hover:bg-red-500 hover:text-white" : "bg-green-50 text-green-500 hover:bg-green-500 hover:text-white"}`}
                                >
                                    {u.status === 'active' ? <><Ban size={14}/> Ban Customer</> : <><CheckCircle size={14}/> Re-Activate</>}
                                </button>
                            </div>
                        </div>
                    ))}
                </motion.div>
            )}

        </AnimatePresence>
      </main>

      {/* --- ADD PRODUCT MODAL --- */}
      <AnimatePresence>
        {isAddingProduct && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsAddingProduct(false)} className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" />
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9 }} className="relative bg-white w-full max-w-xl rounded-[3rem] p-12 shadow-2xl overflow-hidden">
                    <h3 className="text-3xl font-serif mb-8">Add New Masterpiece</h3>
                    <form onSubmit={handleAddProduct} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="Product Name" className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                            <input type="number" placeholder="Price (₹)" className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" required value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
                        </div>
                        <input type="text" placeholder="Quantity (e.g. 200g)" className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" value={newProduct.weight} onChange={e => setNewProduct({...newProduct, weight: e.target.value})} />
                        <select className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none" onChange={e => setNewProduct({...newProduct, category: e.target.value})}>
                            <option value="sweets">Sweets</option>
                            <option value="snacks">Savouries</option>
                            <option value="halwa">Halwa</option>
                            <option value="ladoo">Ladoo</option>
                        </select>
                        <div className="w-full p-8 border-2 border-dashed border-stone-100 rounded-[2rem] flex flex-col items-center justify-center gap-4 text-stone-400">
                             <Upload size={32} />
                             <p className="text-xs font-bold uppercase tracking-widest text-center">Enter Image URL</p>
                             <input type="text" placeholder="https://..." className="w-full p-3 bg-white border border-stone-100 rounded-xl text-xs" onChange={e => setNewProduct({...newProduct, img: e.target.value})} />
                        </div>
                        <button type="submit" className="w-full py-5 bg-[#3D0A12] text-white rounded-full font-bold uppercase tracking-[0.2em] hover:bg-amber-600 transition-all shadow-xl shadow-stone-200">Finalize Product</button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

      {/* --- NEW: EDIT PRODUCT MODAL --- */}
      <AnimatePresence>
        {editingProduct && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setEditingProduct(null)} className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" />
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9 }} className="relative bg-white w-full max-w-xl rounded-[3rem] p-12 shadow-2xl overflow-hidden">
                    <h3 className="text-3xl font-serif mb-8 text-amber-600">Edit {editingProduct.name}</h3>
                    <form onSubmit={handleUpdateProduct} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-2">Product Name</label>
                                <input type="text" className="w-full mt-1 p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" required value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-2">Price (₹)</label>
                                <input type="number" className="w-full mt-1 p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" required value={editingProduct.price} onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-2">Weight</label>
                                <input type="text" className="w-full mt-1 p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:bg-white focus:border-amber-300 transition-all" value={editingProduct.weight} onChange={e => setEditingProduct({...editingProduct, weight: e.target.value})} />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-2">Category</label>
                                <select className="w-full mt-1 p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none" value={editingProduct.category} onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}>
                                    <option value="sweets">Sweets</option>
                                    <option value="snacks">Savouries</option>
                                    <option value="halwa">Halwa</option>
                                    <option value="ladoo">Ladoo</option>
                                </select>
                            </div>
                        </div>
                        <div>
                             <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-2">Update Image URL</label>
                             <input type="text" className="w-full mt-1 p-3 bg-white border border-stone-100 rounded-xl text-xs outline-none focus:border-amber-300" value={editingProduct.img} onChange={e => setEditingProduct({...editingProduct, img: e.target.value})} />
                        </div>
                        <button type="submit" className="w-full py-5 bg-stone-900 text-white rounded-full font-bold uppercase tracking-[0.2em] hover:bg-amber-600 transition-all shadow-xl">Save Heritage Changes</button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- SUB-COMPONENTS ---
const StatCard = ({ label, value, icon: Icon, color, trend }) => (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100 relative group overflow-hidden">
        <div className={`p-4 rounded-2xl ${color} w-fit mb-6`}>
            <Icon size={24} />
        </div>
        <p className="text-stone-400 text-[10px] font-bold uppercase tracking-[0.2em]">{label}</p>
        <div className="flex items-baseline gap-4 mt-2">
            <h2 className="text-3xl font-serif text-stone-900">{value}</h2>
            <span className={`text-[10px] font-black ${trend.includes('+') ? 'text-green-500' : 'text-amber-500'}`}>{trend}</span>
        </div>
        <div className="absolute -right-2 -bottom-2 opacity-[0.03] group-hover:rotate-12 transition-transform duration-700">
            <Icon size={100} />
        </div>
    </div>
);