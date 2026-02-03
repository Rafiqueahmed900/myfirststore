
import React, { useState } from 'react';
// Added ArrowRight, CreditCard, and Truck to the imports from lucide-react
import { Folder, FileText, Code, Database, Server, Image, Copy, Check, Lock, Package, Layers, Layout, Zap, Search, MessageSquare, QrCode, ShoppingBag, User, Star, Heart, ShieldCheck, Key, EyeOff, Globe, Cpu, ZapOff, Cloud, ArrowRight, CreditCard, Truck } from 'lucide-react';

const TechnicalSpecs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'roadmap' | 'security' | 'backend' | 'automation'>('roadmap');
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const webhookCode = `
// Security: Webhook Signature Verification (Easypaisa/JazzCash)
const crypto = require('crypto');

const verifyWebhook = (payload, signature, secret) => {
  const hmac = crypto.createHmac('sha256', secret);
  const digest = hmac.update(JSON.stringify(payload)).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(digest));
};

// Application: Block Replay Attacks
if (Date.now() - payload.timestamp > 300000) throw new Error('Expired Webhook');
`;

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mx-auto h-16 w-16 bg-slate-900 text-white flex items-center justify-center rounded-2xl mb-4 shadow-xl">
             <Cpu size={32} />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">rBay Core Engineering</h1>
          <p className="text-slate-500 mt-2 font-medium">Enterprise Infrastructure & Phase-wise Deployment Blueprint.</p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center border-b border-gray-200 mb-8 overflow-x-auto no-scrollbar gap-2">
          {[
            { id: 'roadmap', label: 'Development Roadmap', icon: Globe },
            { id: 'security', label: 'Security (Bank-Grade)', icon: Lock },
            { id: 'automation', label: 'Auto Logistics', icon: Zap },
            { id: 'backend', label: 'Backend Architecture', icon: Database },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-4 border-b-4 font-black text-xs uppercase tracking-widest transition-all ${activeTab === tab.id ? 'border-red-600 text-slate-900 scale-105' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-slate-950 rounded-3xl overflow-hidden shadow-2xl text-slate-300 border border-slate-800">
          <div className="p-8">
            
            {activeTab === 'roadmap' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="border-l-4 border-red-600 pl-6 mb-12">
                   <h3 className="text-white text-3xl font-black uppercase tracking-tight">Phase-Wise Launch Plan</h3>
                   <p className="text-slate-400 text-sm mt-2 font-medium">Tracking rBay.Store from Local Demo to Global Scale.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase rounded-bl-xl">Completed</div>
                    <h4 className="text-white font-black mb-4 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"/> Phase 1: Local</h4>
                    <ul className="text-xs space-y-3 text-slate-400 font-medium">
                       <li className="flex items-start gap-2"><Check size={12} className="text-emerald-500 mt-0.5"/> UI Foundation (Next.js)</li>
                       <li className="flex items-start gap-2"><Check size={12} className="text-emerald-500 mt-0.5"/> Local MongoDB Integration</li>
                       <li className="flex items-start gap-2"><Check size={12} className="text-emerald-500 mt-0.5"/> Base Security (JWT/MFA)</li>
                    </ul>
                  </div>

                  <div className="bg-white/5 p-6 rounded-2xl border border-amber-500/30 relative overflow-hidden ring-1 ring-amber-500/20">
                    <div className="absolute top-0 right-0 p-2 bg-amber-500/20 text-amber-400 text-[10px] font-black uppercase rounded-bl-xl">In Progress</div>
                    <h4 className="text-white font-black mb-4 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"/> Phase 2: Staging</h4>
                    <ul className="text-xs space-y-3 text-slate-400 font-medium">
                       <li className="flex items-start gap-2"><ArrowRight size={12} className="text-amber-500 mt-0.5"/> Sandbox Payment Gateways</li>
                       <li className="flex items-start gap-2"><ArrowRight size={12} className="text-amber-500 mt-0.5"/> Mock Courier API Hookups</li>
                       <li className="flex items-start gap-2"><ArrowRight size={12} className="text-amber-500 mt-0.5"/> Vulnerability Scanning</li>
                    </ul>
                  </div>

                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10 opacity-50">
                    <div className="absolute top-0 right-0 p-2 bg-slate-500/20 text-slate-400 text-[10px] font-black uppercase rounded-bl-xl">Locked</div>
                    <h4 className="text-white font-black mb-4 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-slate-500"/> Phase 3: Production</h4>
                    <ul className="text-xs space-y-3 text-slate-400 font-medium">
                       <li className="flex items-start gap-2"><Lock size={12} className="text-slate-500 mt-0.5"/> Hostinger Live Deployment</li>
                       <li className="flex items-start gap-2"><Lock size={12} className="text-slate-500 mt-0.5"/> Live Payment APIs</li>
                       <li className="flex items-start gap-2"><Lock size={12} className="text-slate-500 mt-0.5"/> Automated Logistics Hub</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="border-l-4 border-emerald-500 pl-6">
                   <h3 className="text-white text-3xl font-black uppercase tracking-tight">Financial Shield</h3>
                   <p className="text-slate-400 text-sm mt-2 font-medium">PCI-DSS Tokenization & Fraud Detection Systems.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                      <h4 className="text-emerald-400 font-black flex items-center gap-2 mb-4 uppercase tracking-tighter"><ShieldCheck size={18}/> Zero-Storage Card Policy</h4>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Card data is never transmitted to rBay servers. Only <strong>One-Time Use Tokens</strong> provided by JazzCash/Easypaisa are handled.
                      </p>
                   </div>
                   <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                      <h4 className="text-red-400 font-black flex items-center gap-2 mb-4 uppercase tracking-tighter"><Zap size={18}/> Fraud Scoring (AI)</h4>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Every order is processed through a risk engine checking for IP-address mismatches, device fingerprints, and high-frequency purchase patterns.
                      </p>
                   </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-white font-black flex items-center gap-2 text-indigo-400 uppercase tracking-tighter">
                        <Code size={18}/> Webhook Verification Code
                    </h3>
                    <button onClick={() => copyToClipboard(webhookCode, 'webhook')} className="text-slate-500 hover:text-white transition">
                      {copied === 'webhook' ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                    </button>
                  </div>
                  <pre className="bg-black/80 p-6 rounded-2xl font-mono text-xs text-indigo-300 border border-white/5 overflow-x-auto">
                    {webhookCode}
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'automation' && (
               <div className="space-y-8">
                  <div className="border-l-4 border-amber-500 pl-6">
                    <h3 className="text-white text-3xl font-black uppercase">Automated Logistics Hub</h3>
                    <p className="text-slate-400 text-sm mt-2">Simulating the Amazon/Daraz Automated Workflow.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                      { icon: ShoppingBag, label: 'Order Recieved' },
                      { icon: CreditCard, label: 'API Verified' },
                      { icon: MessageSquare, label: 'WhatsApp Sent' },
                      { icon: Truck, label: 'Courier Booked' },
                    ].map((step, i) => (
                      <div key={i} className="bg-white/5 p-4 rounded-xl border border-white/10 text-center">
                        <div className="mx-auto w-10 h-10 bg-amber-500/10 text-amber-500 flex items-center justify-center rounded-lg mb-2"><step.icon size={20}/></div>
                        <p className="text-[10px] font-black uppercase">{step.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-amber-900/10 border border-amber-900/30 p-6 rounded-2xl text-amber-200 text-sm leading-relaxed">
                    <strong>Developer Note:</strong> Courier APIs (TCS/Trax) are simulated in Staging. Production will require live SOAP/REST credentials from logistics partners.
                  </div>
               </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalSpecs;
