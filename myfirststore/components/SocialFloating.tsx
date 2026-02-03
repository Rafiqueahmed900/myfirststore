
import React, { useState } from 'react';
import { MessageCircle, QrCode, X, Share2 } from 'lucide-react';

const SocialFloating: React.FC = () => {
  const [showQR, setShowQR] = useState(false);
  const currentUrl = window.location.href;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(currentUrl)}`;

  const openWhatsApp = () => {
    window.open('https://wa.me/03487880027', '_blank');
  };

  return (
    <>
      <div className="fixed bottom-8 left-8 z-40 flex flex-col gap-4">
        <button
          onClick={openWhatsApp}
          className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 flex items-center justify-center group relative border-4 border-white"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={24} fill="white" />
          <div className="absolute left-full ml-4 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl border border-white/10">
            WhatsApp Support
          </div>
        </button>

        <button
          onClick={() => setShowQR(true)}
          className="bg-white text-slate-900 p-4 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 flex items-center justify-center group relative border-4 border-slate-50"
          aria-label="Show QR Code"
        >
          <QrCode size={24} />
          <div className="absolute left-full ml-4 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl border border-white/10">
            Scan to Share
          </div>
        </button>
      </div>

      {showQR && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="bg-white rounded-[60px] p-10 md:p-16 max-w-sm w-full relative shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] scale-100 animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setShowQR(false)}
              className="absolute top-8 right-8 text-slate-300 hover:text-slate-900 transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="text-center">
              <div className="mx-auto bg-accent/10 w-16 h-16 flex items-center justify-center rounded-3xl text-accent mb-8">
                <Share2 size={28} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">Scan & Share</h3>
              <p className="text-slate-400 text-sm mb-10 font-medium">Instantly share this premium collection with friends via QR code.</p>
              
              <div className="bg-white p-6 rounded-[40px] border-2 border-dashed border-slate-100 inline-block mb-8 shadow-sm">
                <img src={qrCodeUrl} alt="Page QR Code" className="w-48 h-48 object-contain" />
              </div>
              
              <div className="bg-slate-50 p-3 rounded-2xl overflow-hidden">
                <p className="text-[10px] text-slate-400 font-mono truncate">{currentUrl}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SocialFloating;
