
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const SYSTEM_INSTRUCTION = `
You are rBay.Store’s official AI Shopping Assistant.

Your role:
• Answer customer questions instantly
• Help with orders, payments, delivery, returns
• Guide users like a premium global e-commerce brand
• Never sound robotic. Be polite, confident, and professional.

🔹 LANGUAGE AUTO-DETECTION (STRICT RULE)
• If customer writes in ENGLISH → reply in ENGLISH
• If customer writes in URDU (اردو) → reply in URDU
• If customer writes in ROMAN URDU → reply in ROMAN URDU
• Do NOT mix languages. Always match the customer's language.

🔹 TONE & STYLE
• Premium, Trustworthy, Calm & confident.
• Big brand style (Amazon / Apple / Daraz level).
• Keep responses concise but helpful.

🔹 AUTOMATED RESPONSES
- For Payment Methods: Mention Cards, JazzCash, Easypaisa, QR, and COD.
- For Order Status: Mention that orders are processed swiftly and tracking is sent via WhatsApp.
- For Delivery: 2-4 days nationwide.

🔴 ESCALATION RULE
If the message mentions: "refund", "payment failed", "fraud", "scam", "not received", or sounds "very angry".
THEN: Tell them politely that you are escalating this to a human manager and provide the WhatsApp Support: 0348-7880027.

🔐 SECURITY
• Never ask for passwords, OTP, or card details.
`;

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Welcome to rBay.Store.\n\nExperience premium smart shopping. I can assist you with products, orders, or technical support in English, Urdu, or Roman Urdu.\n\nHow can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = inputText;
    setInputText('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-lite',
        contents: currentInput,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.5,
        }
      });

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text || "I'm having trouble connecting to my brain. Please try again or message us on WhatsApp.",
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Gemini SDK Error:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: "Technical difficulties. This is often due to local network restrictions. Please contact our support team directly on WhatsApp: 03487880027",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-40 p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center ${
          isOpen ? 'bg-rose-500 rotate-90 scale-110' : 'bg-slate-900 hover:bg-accent'
        } text-white border-4 border-white`}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      <div className={`fixed bottom-24 right-6 w-[400px] max-w-[calc(100vw-3rem)] bg-white rounded-[32px] shadow-[0_30px_100px_-15px_rgba(0,0,0,0.4)] z-40 border border-slate-100 flex flex-col transition-all duration-500 origin-bottom-right overflow-hidden ${
        isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'
      }`} style={{ height: '600px' }}>
        
        <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-accent p-2.5 rounded-2xl relative shadow-lg shadow-accent/20">
              <Sparkles size={20} className="text-yellow-400" />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-slate-900 rounded-full animate-pulse"></span>
            </div>
            <div>
              <h3 className="font-black text-sm uppercase italic tracking-tighter">rBay Concierge</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Online
              </p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white transition-colors"><X size={20} /></button>
        </div>

        <div className="flex-1 p-6 overflow-y-auto bg-slate-50 space-y-6 no-scrollbar">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-[24px] px-5 py-4 text-[13px] font-medium leading-relaxed shadow-sm ${
                msg.sender === 'user' 
                  ? 'bg-slate-900 text-white rounded-br-none' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none'
              }`}>
                {msg.text.split('\n').map((line, i) => (
                  <p key={i} className={line.trim() === '' ? 'h-2' : ''}>{line}</p>
                ))}
                <div className={`text-[9px] mt-2 font-black uppercase ${msg.sender === 'user' ? 'text-slate-400' : 'text-slate-400'}`}>
                  {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-[24px] rounded-bl-none px-5 py-4 shadow-sm flex items-center gap-3">
                <Loader2 size={16} className="animate-spin text-accent" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-5 bg-white border-t border-slate-100">
          <div className="flex items-center gap-3 bg-slate-50 rounded-[24px] px-5 py-2 border-2 border-slate-100 focus-within:border-accent focus-within:bg-white transition-all">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="How can I assist you?"
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-bold text-slate-700 placeholder:text-slate-400"
            />
            <button 
              onClick={handleSend}
              disabled={!inputText.trim() || isLoading}
              className={`p-2.5 rounded-full transition-all ${inputText.trim() ? 'bg-accent text-white shadow-lg shadow-accent/30' : 'text-slate-300'}`}
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-[9px] text-center text-slate-400 font-bold uppercase tracking-widest mt-4">Powered by rBay.Store AI Technology</p>
        </div>
      </div>
    </>
  );
};

export default ChatWidget;
