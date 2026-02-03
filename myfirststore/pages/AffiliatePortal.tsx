
import React, { useState, useMemo } from 'react';
import { 
  Users, TrendingUp, DollarSign, MousePointer2, Link as LinkIcon, 
  Copy, Check, LayoutDashboard, History, Wallet, Sparkles, 
  ShieldCheck, ArrowRight, Zap, Globe, Package, Filter,
  ExternalLink, MessageSquare, Smartphone, Info, Scissors, Wand2,
  Share2, Facebook, Twitter, Trash2, QrCode, MessageCircle, Link2,
  Search, ChevronDown, Plus, HelpCircle, ChevronRight
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer 
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { MOCK_AFFILIATES, MOCK_AFFILIATE_TRANSACTIONS, PRODUCTS } from '../data/mockData';
import Logo from '../components/Logo';

const AffiliatePortal: React.FC = () => {
  const { user, login } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'links' | 'payouts'>('dashboard');
  const [copied, setCopied] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  
  // Link Architect State
  const [customLinkInput, setCustomLinkInput] = useState('');
  const [generatedDeepLink, setGeneratedDeepLink] = useState('');
  const [showProductPicker, setShowProductPicker] = useState(false);
  const [recentLinks, setRecentLinks] = useState<{url: string, date: string}[]>([]);

  // Mock Affiliate State for Demo
  const isAffiliate = user?.role === 'affiliate' || user?.role === 'developer';
  const affiliateData = MOCK_AFFILIATES[0];
  const transactions = MOCK_AFFILIATE_TRANSACTIONS;

  const copyToClipboard = (text: string, id: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleGenerateDeepLink = (inputOverride?: string) => {
    const input = inputOverride || customLinkInput;
    if (!input.trim()) return;
    
    try {
      let finalUrl = input.trim();
      // Ensure it starts with origin if it's a relative path
      if (!finalUrl.startsWith('http')) {
        const base = window.location.origin;
        finalUrl = `${base}${finalUrl.startsWith('/') ? '' : '/'}${finalUrl}`;
      }

      const url = new URL(finalUrl);
      url.searchParams.set('ref', affiliateData.id);
      const taggedLink = url.toString();
      
      setGeneratedDeepLink(taggedLink);
      
      // Add to session history if new
      if (!recentLinks.some(l => l.url === taggedLink)) {
        setRecentLinks(prev => [{ url: taggedLink, date: new Date().toLocaleTimeString() }, ...prev].slice(0, 5));
      }
    } catch (e) {
      const separator = input.includes('?') ? '&' : '?';
      const taggedLink = `${input}${separator}ref=${affiliateData.id}`;
      setGeneratedDeepLink(taggedLink);
    }
  };

  const selectProductForLink = (productId: number) => {
    const productPath = `/product/${productId}`;
    setCustomLinkInput(productPath);
    handleGenerateDeepLink(productPath);
    setShowProductPicker(false);
  };

  const shareToSocial = (platform: 'whatsapp' | 'facebook' | 'twitter') => {
    if (!generatedDeepLink) return;
    const text = encodeURIComponent(`Check out this exclusive find on rBay Store! 🛍️✨\n\n${generatedDeepLink}`);
    
    const urls = {
      whatsapp: `https://wa.me/?text=${text}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(generatedDeepLink)}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}`
    };
    
    window.open(urls[platform], '_blank');
  };

  const performanceData = [
    { name: 'Mon', clicks: 45, sales: 2 },
    { name: 'Tue', clicks: 82, sales: 5 },
    { name: 'Wed', clicks: 61, sales: 3 },
    { name: 'Thu', clicks: 120, sales: 8 },
    { name: 'Fri', clicks: 145, sales: 12 },
    { name: 'Sat', clicks: 190, sales: 15 },
    { name: 'Sun', clicks: 155, sales: 9 },
  ];

  const faqData = [
    {
      question: "How do I earn commission?",
      answer: "You earn commission by sharing your unique referral links. When a user clicks your link and completes a purchase within 30 days, you receive a percentage of the total order value. Our standard rate is 5-10% depending on the product category."
    },
    {
      question: "How does the tracking system work?",
      answer: "We use a '30-day cookie' system. This means if someone clicks your link but doesn't buy immediately, you still get the credit if they come back and purchase anytime within the next 30 days, as long as they use the same device/browser and haven't cleared their cookies."
    },
    {
      question: "When and how do I get paid?",
      answer: "Payouts are processed weekly every Monday. Once your 'Maturity Balance' reaches at least $50.00, you can request a withdrawal. We currently support JazzCash, Easypaisa, and direct Bank Transfers in Pakistan."
    },
    {
      question: "Can I promote products on social media?",
      answer: "Absolutely! rBay.Store is designed for influencers. You can share links on WhatsApp status, Instagram stories, TikTok bios, or YouTube descriptions. Use our 'Link Architect' tool to create deep links for specific products to increase conversion."
    },
    {
      question: "Is there a limit to how much I can earn?",
      answer: "There is no cap on earnings. The more successful referrals you generate, the more you earn. Top-tier affiliates also gain access to higher commission rates and exclusive pre-launch product samples."
    }
  ];

  const renderFaqSection = () => (
    <section className="py-20">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full text-slate-500 text-[10px] font-black uppercase tracking-widest mb-4">
          <HelpCircle size={14} /> Knowledge Base
        </div>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 uppercase italic">Frequently Asked Questions</h2>
        <p className="text-slate-500 mt-2 font-medium">Everything you need to know about the rBay Affiliate System.</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqData.map((faq, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-3xl overflow-hidden transition-all shadow-sm hover:shadow-md">
            <button 
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              className="w-full px-8 py-6 flex items-center justify-between text-left group"
            >
              <span className="font-black text-slate-900 uppercase italic text-sm tracking-tight group-hover:text-accent transition-colors">
                {faq.question}
              </span>
              <ChevronRight className={`text-slate-400 transition-transform duration-300 ${openFaq === idx ? 'rotate-90' : ''}`} size={20} />
            </button>
            <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openFaq === idx ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="px-8 pb-8 text-sm text-slate-500 font-medium leading-relaxed border-t border-slate-50 pt-4">
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  if (!isAffiliate) {
    return (
      <div className="bg-slate-50 min-h-screen pt-20 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="bg-accent/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-accent">
               <Sparkles size={40} />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter uppercase italic">Earn with rBay</h1>
            <p className="text-slate-500 mt-4 text-xl max-w-2xl mx-auto font-medium">
              Join the elite circle of rBay influencers. Promote premium products and earn up to <span className="text-accent font-black">10% commission</span> on every successful referral.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: LinkIcon, title: "Share Links", desc: "Use your unique ID to share products on WhatsApp, TikTok, or Instagram." },
              { icon: Smartphone, title: "Track ROI", desc: "Bank-grade dashboard to monitor every click and conversion in real-time." },
              { icon: Wallet, title: "Fast Payout", desc: "Get paid via JazzCash, Easypaisa or Bank Transfer every week." },
            ].map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center group hover:border-accent transition-all">
                <div className="bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-900 group-hover:bg-accent group-hover:text-white transition-all">
                   <f.icon size={28} />
                </div>
                <h3 className="font-black text-slate-900 uppercase italic mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 rounded-[40px] p-12 text-white text-center relative overflow-hidden">
             <div className="relative z-10">
                <h2 className="text-3xl font-black uppercase italic mb-6">Start Your Journey Today</h2>
                <button 
                  onClick={() => login('user')}
                  className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all shadow-xl flex items-center gap-4 mx-auto"
                >
                  Apply Now <ArrowRight size={20} />
                </button>
                <p className="mt-6 text-slate-400 text-xs font-black uppercase tracking-widest">No hidden fees • Global coverage • Secure platform</p>
             </div>
             <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                <Globe size={300} />
             </div>
          </div>

          {renderFaqSection()}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
           <div>
              <h1 className="text-3xl font-black uppercase italic tracking-tighter">Affiliate Control Tower</h1>
              <p className="text-slate-400 font-medium flex items-center gap-2 mt-1">
                 <ShieldCheck size={16} className="text-emerald-400" /> Identity Verified — {affiliateData.id}
              </p>
           </div>
           <div className="flex gap-4">
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-center min-w-[120px]">
                 <p className="text-[10px] font-black text-slate-500 uppercase">Available</p>
                 <p className="text-xl font-black">${affiliateData.pendingBalance.toFixed(2)}</p>
              </div>
              <div className="bg-accent p-4 rounded-2xl text-center min-w-[120px] shadow-lg shadow-accent/20">
                 <p className="text-[10px] font-black text-white/70 uppercase">Total Earned</p>
                 <p className="text-xl font-black">${affiliateData.totalEarnings.toFixed(2)}</p>
              </div>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8">
        {/* Navigation */}
        <div className="flex bg-white rounded-2xl p-1 shadow-sm border border-slate-200 mb-8 w-fit mx-auto md:mx-0">
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Analytics' },
              { id: 'links', icon: LinkIcon, label: 'Assets' },
              { id: 'payouts', icon: Wallet, label: 'Financials' },
            ].map(tab => (
              <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-6 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${activeTab === tab.id ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-900'}`}
              >
                  <tab.icon size={16} /> {tab.label}
              </button>
            ))}
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             {/* Charts */}
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                           <h3 className="font-black text-slate-900 uppercase italic">Traffic & Sales</h3>
                           <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">7-Day Conversion Timeline</p>
                        </div>
                    </div>
                    <div className="h-[300px]">
                       <ResponsiveContainer width="100%" height="100%">
                           <AreaChart data={performanceData}>
                               <defs>
                                   <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                                       <stop offset="5%" stopColor="#4338ca" stopOpacity={0.1}/>
                                       <stop offset="95%" stopColor="#4338ca" stopOpacity={0}/>
                                   </linearGradient>
                               </defs>
                               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                               <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} />
                               <YAxis hide />
                               <RechartsTooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                               <Area type="monotone" dataKey="clicks" stroke="#4338ca" fill="url(#colorClicks)" strokeWidth={4} dot={{r: 4}} />
                           </AreaChart>
                       </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                    <h3 className="font-black text-slate-900 uppercase italic">Referral Stats</h3>
                    {[
                      { icon: MousePointer2, label: "Total Clicks", val: "1,245", color: "text-indigo-600", desc: "Total link clicks recorded from all shared referral assets." },
                      { icon: Users, label: "Unique Users", val: "890", color: "text-blue-600", desc: "Estimated number of distinct individuals who visited via your links." },
                      { icon: Package, label: "Conversions", val: "42", color: "text-emerald-600", desc: "Successful orders completed by users you referred to rBay." },
                      { icon: TrendingUp, label: "Conv. Rate", val: "3.4%", color: "text-amber-600", desc: "Percentage of total clicks that resulted in a successful purchase." },
                    ].map((s, i) => (
                      <div key={i} className="flex items-center gap-4 group/stat">
                         <div className={`p-3 rounded-xl bg-slate-50 ${s.color} group-hover/stat:scale-110 transition-transform`}><s.icon size={20} /></div>
                         <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 relative">
                               {s.label}
                               <span className="relative group/tooltip">
                                 <Info size={10} className="cursor-help text-slate-300 hover:text-slate-500 transition-colors" />
                                 <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2.5 bg-slate-900 text-white text-[9px] font-bold rounded-xl opacity-0 translate-y-2 group-hover/tooltip:opacity-100 group-hover/tooltip:translate-y-0 transition-all pointer-events-none z-50 shadow-2xl normal-case leading-relaxed text-center">
                                   {s.desc}
                                   <span className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-slate-900"></span>
                                 </span>
                               </span>
                            </p>
                            <p className="text-xl font-black text-slate-900">{s.val}</p>
                         </div>
                      </div>
                    ))}
                </div>
             </div>

             {/* Recent Conversions Table */}
             <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                   <h3 className="font-black text-slate-900 uppercase italic">Live Transactions</h3>
                   <span className="text-[10px] font-black bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full border border-emerald-100 uppercase tracking-widest">Real-time Feed</span>
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                      <thead>
                         <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <th className="px-8 py-4">Order ID</th>
                            <th className="px-8 py-4">Date</th>
                            <th className="px-8 py-4">Value</th>
                            <th className="px-8 py-4">Your Cut</th>
                            <th className="px-8 py-4">Status</th>
                         </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                         {transactions.map(tx => (
                            <tr key={tx.id} className="text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                               <td className="px-8 py-4 font-mono">{tx.orderId}</td>
                               <td className="px-8 py-4">{tx.date}</td>
                               <td className="px-8 py-4">${tx.orderAmount.toFixed(2)}</td>
                               <td className="px-8 py-4 text-emerald-600">+${tx.commissionEarned.toFixed(2)}</td>
                               <td className="px-8 py-4">
                                  <span className={`px-3 py-1 rounded-full text-[10px] uppercase font-black ${tx.status === 'approved' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-amber-100 text-amber-700 border border-amber-200'}`}>
                                     {tx.status}
                                  </span>
                               </td>
                            </tr>
                         ))}
                      </tbody>
                   </table>
                </div>
             </div>
          </div>
        )}

        {activeTab === 'links' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             {/* Link Architect Section */}
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Dedicated Generator UI */}
                <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className="bg-accent text-white p-2.5 rounded-2xl shadow-lg shadow-accent/20"><Wand2 size={24} /></div>
                         <div>
                            <h2 className="text-2xl font-black text-slate-900 uppercase italic">Link Architect</h2>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Tag products with ID: {affiliateData.id}</p>
                         </div>
                      </div>
                   </div>

                   <div className="space-y-6">
                      <div className="space-y-4">
                         {/* Quick Product Picker */}
                         <div className="relative">
                            <button 
                               onClick={() => setShowProductPicker(!showProductPicker)}
                               className="w-full flex items-center justify-between bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl hover:border-accent transition-all group"
                            >
                               <span className="flex items-center gap-2 text-sm font-bold text-slate-600">
                                  <Search size={16} className="text-slate-400 group-hover:text-accent" />
                                  {customLinkInput ? 'Target URL Selected' : 'Quick-Pick Product...'}
                               </span>
                               <ChevronDown size={18} className={`text-slate-400 transition-transform ${showProductPicker ? 'rotate-180' : ''}`} />
                            </button>

                            {showProductPicker && (
                               <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 max-h-[300px] overflow-y-auto animate-in slide-in-from-top-2">
                                  {PRODUCTS.map(p => (
                                     <button 
                                        key={p.id}
                                        onClick={() => selectProductForLink(p.id)}
                                        className="w-full p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0"
                                     >
                                        <img src={p.image} className="w-10 h-10 rounded-lg object-cover" />
                                        <div className="text-left">
                                           <p className="text-sm font-black text-slate-900 truncate">{p.name}</p>
                                           <p className="text-[10px] text-slate-400 font-bold uppercase">{p.category}</p>
                                        </div>
                                     </button>
                                  ))}
                               </div>
                            )}
                         </div>

                         {/* Manual URL Input */}
                         <div className="relative">
                            <input 
                               placeholder="Or paste any rBay link..." 
                               value={customLinkInput}
                               onChange={(e) => setCustomLinkInput(e.target.value)}
                               className="w-full bg-slate-50 p-5 pr-14 rounded-2xl border-2 border-slate-100 outline-none focus:border-accent focus:bg-white font-bold text-sm transition-all"
                            />
                            {customLinkInput && (
                               <button 
                                  onClick={() => setCustomLinkInput('')}
                                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-rose-500 transition-colors"
                               >
                                  <Trash2 size={18} />
                               </button>
                            )}
                         </div>
                         
                         <button 
                            onClick={() => handleGenerateDeepLink()}
                            className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-accent transition-all active:scale-[0.98] shadow-lg shadow-slate-200 flex items-center justify-center gap-3"
                         >
                            <Zap size={18} fill="currentColor" /> Generate Asset
                         </button>
                      </div>

                      {generatedDeepLink && (
                         <div className="animate-in slide-in-from-top-4 duration-300 space-y-4">
                            <div className="p-6 bg-emerald-50 rounded-2xl border-2 border-emerald-100/50 relative group">
                               <div className="flex justify-between items-center mb-3">
                                  <label className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Link Ready</label>
                                  <div className="flex gap-2">
                                     <button 
                                       onClick={() => copyToClipboard(generatedDeepLink, 'deep')}
                                       className="bg-white text-emerald-600 p-2 rounded-lg border border-emerald-100 shadow-sm hover:bg-accent hover:text-white transition-all"
                                     >
                                        {copied === 'deep' ? <Check size={16} /> : <Copy size={16} />}
                                     </button>
                                     <a 
                                        href={generatedDeepLink} 
                                        target="_blank" 
                                        className="bg-white text-slate-400 p-2 rounded-lg border border-slate-100 shadow-sm hover:text-accent transition-all"
                                     >
                                        <ExternalLink size={16} />
                                     </a>
                                  </div>
                               </div>
                               <p className="font-mono text-xs font-bold text-emerald-700 break-all leading-relaxed pr-8">
                                  {generatedDeepLink}
                               </p>
                            </div>

                            <div className="flex flex-col gap-3">
                               <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">
                                  <Share2 size={12} /> Instant Blast
                               </div>
                               <div className="grid grid-cols-3 gap-3">
                                  <button onClick={() => shareToSocial('whatsapp')} className="bg-[#25D366] text-white p-3 rounded-xl flex items-center justify-center gap-2 font-black text-[10px] uppercase hover:opacity-90 transition-opacity"><MessageCircle size={14} fill="white" /> WhatsApp</button>
                                  <button onClick={() => shareToSocial('facebook')} className="bg-[#1877F2] text-white p-3 rounded-xl flex items-center justify-center gap-2 font-black text-[10px] uppercase hover:opacity-90 transition-opacity"><Facebook size={14} fill="white" /> Meta</button>
                                  <button onClick={() => shareToSocial('twitter')} className="bg-black text-white p-3 rounded-xl flex items-center justify-center gap-2 font-black text-[10px] uppercase hover:opacity-90 transition-opacity"><Twitter size={14} fill="white" /> X / Tweet</button>
                               </div>
                            </div>
                         </div>
                      )}
                   </div>
                </div>

                {/* Session History & Master Links */}
                <div className="space-y-8">
                   <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-6">
                      <div className="flex items-center gap-3">
                         <div className="bg-slate-100 p-2.5 rounded-2xl text-slate-900"><History size={24} /></div>
                         <h2 className="text-xl font-black text-slate-900 uppercase italic">Session History</h2>
                      </div>
                      <div className="space-y-3">
                         {recentLinks.length === 0 ? (
                            <div className="py-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                               <p className="text-xs font-bold text-slate-400 uppercase">No links generated yet</p>
                            </div>
                         ) : (
                            recentLinks.map((l, i) => (
                               <div key={i} className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-slate-100 hover:border-accent transition-all group">
                                  <div className="bg-slate-50 p-2 rounded-lg text-slate-400 group-hover:text-accent"><Link2 size={14} /></div>
                                  <div className="flex-1 min-w-0">
                                     <p className="text-[10px] font-mono font-bold text-slate-500 truncate">{l.url}</p>
                                     <p className="text-[8px] text-slate-300 font-black uppercase">{l.date}</p>
                                  </div>
                                  <button 
                                    onClick={() => copyToClipboard(l.url, `hist-${i}`)}
                                    className="text-slate-300 hover:text-accent transition-colors"
                                  >
                                     {copied === `hist-${i}` ? <Check size={16} /> : <Copy size={16} />}
                                  </button>
                               </div>
                            ))
                         )}
                      </div>
                   </div>

                   <div className="bg-slate-900 p-8 rounded-[32px] text-white space-y-6 relative overflow-hidden group">
                      <div className="relative z-10">
                         <h3 className="text-xl font-black uppercase italic mb-2">Global storefront</h3>
                         <p className="text-xs text-slate-400 mb-6 leading-relaxed">Direct your audience to the main shop page. Commissions will apply to any product they buy within the session.</p>
                         <div className="flex items-center gap-2 bg-white/5 p-2 rounded-2xl border border-white/10">
                            <input readOnly value={`https://rbay.store/shop?ref=${affiliateData.id}`} className="flex-1 bg-transparent px-3 font-mono text-xs text-slate-300 outline-none truncate" />
                            <button 
                               onClick={() => copyToClipboard(`https://rbay.store/shop?ref=${affiliateData.id}`, 'master')}
                               className="bg-white text-slate-900 p-3 rounded-xl hover:bg-accent hover:text-white transition-all shadow-xl"
                            >
                               {copied === 'master' ? <Check size={16} /> : <Copy size={16} />}
                            </button>
                         </div>
                      </div>
                      <Globe size={150} className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform" />
                   </div>
                </div>
             </div>

             {/* Pro Product Asset Library */}
             <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-10">
                   <div>
                      <h3 className="text-2xl font-black text-slate-900 uppercase italic">High-Converting Assets</h3>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">One-Click Taggable Downloads</p>
                   </div>
                   <div className="flex items-center gap-4">
                      <div className="hidden md:flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                         <Filter size={14} /> Global Filters
                      </div>
                      <select className="bg-slate-50 border-none rounded-xl text-xs font-bold px-4 py-2 outline-none focus:ring-2 focus:ring-accent transition-all">
                         <option>Trending Now</option>
                         <option>Highest Commission</option>
                      </select>
                   </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                   {PRODUCTS.slice(0, 4).map(p => (
                      <div key={p.id} className="bg-white p-5 rounded-3xl border border-slate-100 hover:border-accent hover:shadow-2xl hover:shadow-indigo-500/10 transition-all group relative">
                         <div className="aspect-square rounded-2xl overflow-hidden mb-5 bg-slate-50 relative">
                            <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                               <QrCode size={16} className="text-slate-900" />
                            </div>
                         </div>
                         <h4 className="text-sm font-black text-slate-900 mb-1 line-clamp-1">{p.name}</h4>
                         <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black text-slate-400 uppercase">{p.category}</span>
                            <div className="flex items-center gap-1">
                               <span className="text-[10px] font-black text-emerald-600 uppercase">7% Profit</span>
                            </div>
                         </div>
                         
                         <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all rounded-3xl flex items-center justify-center gap-3">
                            <button 
                               onClick={() => copyToClipboard(`https://rbay.store/product/${p.id}?ref=${affiliateData.id}`, `p-${p.id}`)}
                               className="bg-white text-slate-900 px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all shadow-xl active:scale-95 flex items-center gap-2"
                            >
                               {copied === `p-${p.id}` ? <Check size={14} /> : <Plus size={14} />}
                               {copied === `p-${p.id}` ? 'LINK COPIED' : 'FETCH LINK'}
                            </button>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {activeTab === 'payouts' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                   <h3 className="font-black text-slate-900 uppercase italic mb-8">Withdrawal Engine</h3>
                   <div className="space-y-6">
                      <div className="bg-slate-900 p-8 rounded-2xl text-white relative overflow-hidden">
                         <div className="relative z-10">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Maturity Balance</p>
                            <p className="text-4xl font-black">${affiliateData.pendingBalance.toFixed(2)}</p>
                            <button className="mt-8 w-full bg-white text-slate-900 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-emerald-400 hover:text-white transition-all shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                               Request Payout
                            </button>
                            <p className="mt-4 text-[10px] text-slate-500 font-bold text-center uppercase italic">Minimum Payout: $50.00</p>
                         </div>
                         <div className="absolute top-[-20px] right-[-20px] opacity-10 rotate-12 pointer-events-none">
                            <Wallet size={120} />
                         </div>
                      </div>
                   </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                   <h3 className="font-black text-slate-900 uppercase italic mb-8">Method Configuration</h3>
                   <div className="space-y-4">
                      {[
                        { icon: Smartphone, label: 'JazzCash / Easypaisa', val: affiliateData.payoutDetails, active: true },
                        { icon: Globe, label: 'Swift Bank Transfer', val: 'Not Configured', active: false },
                      ].map((m, i) => (
                        <div key={i} className={`p-4 rounded-2xl border ${m.active ? 'border-accent bg-indigo-50/50' : 'border-slate-100 grayscale opacity-50'} flex items-center justify-between`}>
                           <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${m.active ? 'bg-accent text-white' : 'bg-slate-200 text-slate-400'}`}><m.icon size={20} /></div>
                              <div>
                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m.label}</p>
                                 <p className="text-sm font-bold text-slate-900">{m.val}</p>
                              </div>
                           </div>
                           {m.active && <span className="text-emerald-500 font-black text-[10px] uppercase">Primary</span>}
                        </div>
                      ))}
                      <button className="w-full text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-slate-900 transition-colors py-2">Update Credentials</button>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* Global FAQ Section (Always Visible) */}
        {renderFaqSection()}
      </div>
    </div>
  );
};

export default AffiliatePortal;
