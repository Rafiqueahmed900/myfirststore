
import React, { useState } from 'react';
import { 
  ShoppingBag, LayoutGrid, Package, Truck, Lock, 
  DollarSign, ShieldAlert, UserPlus, Search, MoreVertical,
  Download, Globe, Zap, ShieldCheck, Activity, RefreshCw, 
  Image as ImageIcon, Edit3, Save, RotateCcw
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  PRODUCTS, MOCK_ORDERS, USER_GROWTH_DATA, MOCK_AUDIT_LOGS
} from '../data/mockData';
import { Product, Order, AuditLog } from '../types';
import { useSettings } from '../context/SettingsContext';

type Environment = 'local' | 'staging' | 'production';

const AdminDashboard: React.FC = () => {
  const { settings, updateSettings, updateSlide, resetToDefaults } = useSettings();
  const [activeTab, setActiveTab] = useState<'overview' | 'storefront' | 'products' | 'orders' | 'logistics' | 'security'>('overview');
  const [env, setEnv] = useState<Environment>('local');
  
  // Local state for basic data (would be API calls in prod)
  const [orders] = useState<Order[]>(MOCK_ORDERS);
  const [auditLogs] = useState<AuditLog[]>(MOCK_AUDIT_LOGS);

  const getStatusColor = (status: string) => {
    switch(status.toLowerCase()) {
      case 'success': case 'delivered': case 'active': case 'completed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'pending': case 'processing': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'confirmed': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'blocked': case 'failed': case 'rejected': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getRiskColor = (level: string) => {
    switch(level) {
      case 'Low': return 'text-emerald-500';
      case 'Medium': return 'text-amber-500';
      case 'High': return 'text-rose-500';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-12 font-sans selection:bg-accent selection:text-white">
      {/* Top Utility Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-3 flex justify-between items-center sticky top-0 z-50 shadow-sm">
         <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-900 text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">
               <ShieldCheck size={14} className="text-emerald-400" /> 
               Zero-Trust Shield Active
            </div>
            <div className="h-4 w-[1px] bg-slate-200 hidden sm:block" />
            <div className="hidden sm:flex bg-slate-100 p-1 rounded-lg gap-1">
                {(['local', 'staging', 'production'] as Environment[]).map(e => (
                   <button 
                     key={e} 
                     onClick={() => setEnv(e)}
                     className={`px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest transition-all ${env === e ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                   >
                     {e}
                   </button>
                ))}
            </div>
         </div>
         <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
               <p className="text-[10px] font-black text-slate-400 uppercase">Lead Architect</p>
               <p className="text-[10px] font-mono font-bold text-accent">SESSION: 29:45</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-xs border border-white/10 shadow-lg">SA</div>
         </div>
      </div>

      <div className="max-w-[1600px] mx-auto p-6 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
            <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">Control Tower</h1>
                <p className="text-slate-500 text-xs mt-1 font-medium flex items-center gap-2">
                   <Activity size={14} /> Global Operations Dashboard — <span className="text-accent font-bold uppercase">{env} Environment</span>
                </p>
            </div>
            
            <div className="flex bg-white rounded-2xl p-1 shadow-sm border border-slate-200 overflow-x-auto w-full md:w-auto hide-scrollbar">
                {[
                  { id: 'overview', icon: LayoutGrid, label: 'Analytics' },
                  { id: 'storefront', icon: ImageIcon, label: 'Storefront' },
                  { id: 'products', icon: ShoppingBag, label: 'Inventory' },
                  { id: 'orders', icon: Package, label: 'Orders' },
                  { id: 'logistics', icon: Truck, label: 'Logistics' },
                  { id: 'security', icon: Lock, label: 'Security' },
                ].map(tab => (
                  <button 
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`px-6 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === tab.id ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                      <tab.icon size={16} /> {tab.label}
                  </button>
                ))}
            </div>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Net Revenue", val: "PKR 4.2M", sub: "+12% Growth", icon: DollarSign, color: "text-indigo-600", bg: "bg-indigo-50" },
                  { label: "AI Risk Score", val: "94/100", sub: "Safety Index", icon: ShieldAlert, color: "text-emerald-600", bg: "bg-emerald-50" },
                  { label: "Active Orders", val: "48", sub: "Processing", icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
                  { label: "Affiliates", val: "12", sub: "Verified Agents", icon: UserPlus, color: "text-rose-600", bg: "bg-rose-50" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
                      <div className="relative z-10 flex items-center gap-4">
                        <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} transition-transform group-hover:scale-110`}><stat.icon size={24} /></div>
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                           <h3 className="text-2xl font-black text-slate-900">{stat.val}</h3>
                           <p className={`text-[10px] font-bold ${stat.color}`}>{stat.sub}</p>
                        </div>
                      </div>
                  </div>
                ))}
             </div>
             <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[400px]">
                <h3 className="font-black text-slate-900 uppercase italic mb-8">Revenue Intelligence</h3>
                <div className="h-[300px]">
                   <ResponsiveContainer width="100%" height="100%">
                       <AreaChart data={USER_GROWTH_DATA}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                           <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} />
                           <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} />
                           <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                           <Area type="monotone" dataKey="revenue" stroke="#4338ca" fillOpacity={0.1} strokeWidth={4} />
                       </AreaChart>
                   </ResponsiveContainer>
                </div>
             </div>
          </div>
        )}

        {/* --- STOREFRONT MANAGEMENT --- */}
        {activeTab === 'storefront' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               {/* General Settings */}
               <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                  <h3 className="font-black text-slate-900 uppercase italic mb-6">Identity & Branding</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Store Name</label>
                      <input 
                        value={settings.siteName}
                        onChange={(e) => updateSettings({ siteName: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-accent outline-none" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Custom Logo URL (Leave empty for default)</label>
                      <input 
                        value={settings.logoUrl || ''}
                        onChange={(e) => updateSettings({ logoUrl: e.target.value || null })}
                        placeholder="https://..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-accent outline-none" 
                      />
                      {settings.logoUrl && (
                        <div className="mt-4 p-4 bg-slate-900 rounded-xl flex items-center justify-center">
                          <img src={settings.logoUrl} alt="Preview" className="h-10 object-contain" />
                        </div>
                      )}
                    </div>
                  </div>
               </div>

               {/* Hero Banner Management */}
               <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                     <h3 className="font-black text-slate-900 uppercase italic">Hero Carousel</h3>
                     <button onClick={resetToDefaults} className="text-[10px] font-black text-rose-500 uppercase flex items-center gap-1 hover:text-rose-600"><RotateCcw size={12}/> Reset</button>
                  </div>
                  <div className="space-y-6 max-h-[500px] overflow-y-auto no-scrollbar pr-2">
                     {settings.heroSlides.map((slide) => (
                       <div key={slide.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50">
                          <div className="flex items-start gap-4 mb-4">
                             <img src={slide.image} className="w-20 h-20 rounded-lg object-cover bg-slate-200" alt="Slide" />
                             <div className="flex-1 space-y-2">
                                <input 
                                  value={slide.title}
                                  onChange={(e) => updateSlide(slide.id, { title: e.target.value })}
                                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold" 
                                  placeholder="Title"
                                />
                                <input 
                                  value={slide.image}
                                  onChange={(e) => updateSlide(slide.id, { image: e.target.value })}
                                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-[10px]" 
                                  placeholder="Image URL"
                                />
                             </div>
                          </div>
                          <input 
                             value={slide.subtitle}
                             onChange={(e) => updateSlide(slide.id, { subtitle: e.target.value })}
                             className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs" 
                             placeholder="Subtitle"
                          />
                       </div>
                     ))}
                  </div>
               </div>
             </div>
          </div>
        )}

        {/* --- ORDERS --- */}
        {activeTab === 'orders' && (
           <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-500">
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                 <h3 className="font-black text-slate-900 uppercase italic">Active Order Matrix</h3>
                 <div className="flex gap-4">
                    <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2"><Download size={16} /> Export</button>
                 </div>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead>
                       <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                          <th className="px-8 py-4">ID</th>
                          <th className="px-8 py-4">Amount</th>
                          <th className="px-8 py-4">Status</th>
                          <th className="px-8 py-4 text-right">Risk</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                       {orders.map(order => (
                          <tr key={order.id} className="text-sm font-bold text-slate-700 hover:bg-slate-50">
                             <td className="px-8 py-6">{order.id}</td>
                             <td className="px-8 py-6">${order.amount}</td>
                             <td className="px-8 py-6">
                                <span className={`px-3 py-1 rounded-full text-[10px] uppercase font-black border ${getStatusColor(order.status)}`}>
                                   {order.status}
                                </span>
                             </td>
                             <td className="px-8 py-6 text-right">
                                <span className={`text-[10px] font-black ${getRiskColor(order.riskLevel)}`}>{order.riskLevel}</span>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        )}

        {/* --- LOGISTICS --- */}
        {activeTab === 'logistics' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                   <h3 className="font-black text-slate-900 uppercase italic mb-8">Logistics Hub</h3>
                   <div className="space-y-6">
                      {orders.filter(o => o.trackingId).map(order => (
                        <div key={order.id} className="p-6 bg-slate-50 rounded-[24px] border border-slate-100 flex justify-between items-center">
                           <div className="flex gap-4 items-center">
                              <div className="bg-white p-3 rounded-xl shadow-sm text-accent"><Truck size={24}/></div>
                              <div>
                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{order.courierPartner}</p>
                                 <p className="text-lg font-black text-slate-900 font-mono">{order.trackingId}</p>
                              </div>
                           </div>
                           <button className="text-accent font-black text-[10px] uppercase tracking-widest">Track</button>
                        </div>
                      ))}
                   </div>
                </div>
                <div className="bg-slate-900 p-8 rounded-[32px] text-white">
                   <h3 className="font-black uppercase italic mb-4">Partner API Status</h3>
                   <div className="space-y-4">
                      {['TCS', 'TRAX', 'LEOPARDS'].map(c => (
                         <div key={c} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                            <span className="font-black text-xs">{c}</span>
                            <span className="text-[10px] font-black text-emerald-400 uppercase">Online</span>
                         </div>
                      ))}
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
