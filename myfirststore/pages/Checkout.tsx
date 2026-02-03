
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Navigate, Link, useLocation } from 'react-router-dom';
import { ArrowLeft, CreditCard, Banknote, CheckCircle, Wallet, ShieldCheck, Zap, Loader, MessageCircle, Lock } from 'lucide-react';
import { CartItem } from '../types';

type PaymentMethod = 'cod' | 'card' | 'jazzcash' | 'easypaisa';

const Checkout: React.FC = () => {
  const { cart, totalPrice: cartTotal, clearCart } = useCart();
  const location = useLocation();
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState<string>('');
  const [fraudScore, setFraudScore] = useState<number>(0);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  
  const directPurchaseItems: CartItem[] | undefined = (location.state as any)?.directPurchase;
  const checkoutItems = directPurchaseItems || cart;
  const checkoutTotal = directPurchaseItems 
    ? directPurchaseItems.reduce((sum, item) => sum + ((item.offerPrice || item.price) * item.quantity), 0) 
    : cartTotal;
  const shippingFee = checkoutTotal > 5000 ? 0 : 250;
  const finalTotal = checkoutTotal + shippingFee;

  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', address: '', city: '', postalCode: '', phone: ''
  });

  if (checkoutItems.length === 0 && step !== 'confirmation') {
    return <Navigate to="/cart" replace />;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const calculateRisk = () => {
    let score = 5;
    if (paymentMethod === 'cod') score += 10;
    if (checkoutTotal > 20000) score += 20;
    setFraudScore(Math.min(95, Math.max(5, score + Math.floor(Math.random() * 5))));
  };

  const validateShipping = () => {
    const newErrors: {[key: string]: string} = {};
    if (!formData.firstName) newErrors.firstName = 'Name required';
    if (!formData.address) newErrors.address = 'Address required';
    if (!formData.city) newErrors.city = 'City required';
    if (!formData.phone) newErrors.phone = 'Phone required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const proceedToPayment = () => {
    if (validateShipping()) {
      calculateRisk();
      setStep('payment');
    }
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    const newOrderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setTimeout(() => {
        setOrderId(newOrderId);
        setStep('confirmation');
        setIsProcessing(false);
        if (!directPurchaseItems) clearCart();
    }, 2000);
  };

  const handleWhatsAppConfirm = () => {
    const template = `Hello rBay Team,\n\nI have placed an order:\n• Order #: ${orderId}\n• Address: ${formData.address}, ${formData.city}\n• Phone: ${formData.phone}\n• Method: ${paymentMethod.toUpperCase()}\n• Total: Rs. ${finalTotal.toLocaleString()}`;
    const whatsappUrl = `https://wa.me/03487880027?text=${encodeURIComponent(template)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (step === 'confirmation') {
      return (
          <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4">
              <div className="max-w-lg w-full bg-slate-50 p-10 md:p-16 rounded-[60px] shadow-premium text-center border border-slate-100">
                  <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-emerald-50 mb-8">
                      <CheckCircle className="h-12 w-12 text-emerald-500" />
                  </div>
                  <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4 tracking-tight italic">Order Confirmed!</h2>
                  <p className="text-slate-500 font-medium mb-10 leading-relaxed">Thank you, {formData.firstName}. We have received your order. Please confirm on WhatsApp for faster processing.</p>
                  <div className="bg-white p-8 rounded-[40px] mb-10 border border-slate-200 shadow-sm">
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Order ID</p>
                    <p className="text-2xl font-black text-slate-900 tracking-tighter">{orderId}</p>
                  </div>
                  <div className="space-y-4">
                    <button 
                      onClick={handleWhatsAppConfirm}
                      className="w-full bg-[#25D366] text-white py-5 rounded-[24px] font-black uppercase tracking-widest hover:bg-[#20b858] transition shadow-xl flex items-center justify-center gap-3 active:scale-95"
                    >
                        <MessageCircle size={20} fill="white" /> WhatsApp Confirmation
                    </button>
                    <Link to="/" className="block w-full bg-slate-900 text-white py-5 rounded-[24px] font-black uppercase tracking-widest hover:bg-accent transition-all">Back to Home</Link>
                  </div>
              </div>
          </div>
      )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-6">
            <Link to="/cart" className="text-slate-400 hover:text-slate-900 flex items-center gap-2 font-black text-[10px] uppercase tracking-widest">
                <ArrowLeft size={16} /> Edit Cart
            </Link>
            <h1 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">Premium Checkout</h1>
            <div className="flex items-center gap-2 text-emerald-600 text-[10px] font-black uppercase tracking-widest"><ShieldCheck size={16} /><span>Secure Port</span></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            {step === 'shipping' && (
                <div className="bg-white p-10 md:p-12 rounded-[40px] shadow-premium border border-slate-100">
                    <h2 className="text-2xl font-black text-slate-900 uppercase italic mb-10">Delivery Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input name="firstName" placeholder="Full Name" value={formData.firstName} onChange={handleInputChange} className={`w-full p-5 bg-slate-50 rounded-2xl border ${errors.firstName ? 'border-red-500' : 'border-slate-100'} outline-none focus:ring-2 focus:ring-accent font-bold text-sm`} />
                        <input name="phone" placeholder="WhatsApp Number" value={formData.phone} onChange={handleInputChange} className={`w-full p-5 bg-slate-50 rounded-2xl border ${errors.phone ? 'border-red-500' : 'border-slate-100'} outline-none focus:ring-2 focus:ring-accent font-bold text-sm`} />
                        <input name="address" placeholder="Full Address" value={formData.address} onChange={handleInputChange} className={`w-full p-5 bg-slate-50 rounded-2xl border ${errors.address ? 'border-red-500' : 'border-slate-100'} outline-none focus:ring-2 focus:ring-accent font-bold text-sm md:col-span-2`} />
                        <input name="city" placeholder="City" value={formData.city} onChange={handleInputChange} className={`w-full p-5 bg-slate-50 rounded-2xl border ${errors.city ? 'border-red-500' : 'border-slate-100'} outline-none focus:ring-2 focus:ring-accent font-bold text-sm`} />
                        <input name="postalCode" placeholder="Postal Code (Optional)" value={formData.postalCode} onChange={handleInputChange} className="w-full p-5 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:ring-2 focus:ring-accent font-bold text-sm" />
                    </div>
                    <button onClick={proceedToPayment} className="mt-12 w-full bg-slate-900 text-white py-5 rounded-[24px] font-black uppercase tracking-widest hover:bg-accent transition shadow-2xl active:scale-[0.98]">Confirm Logistics</button>
                </div>
            )}

            {step === 'payment' && (
                <div className="bg-white p-10 md:p-12 rounded-[40px] shadow-premium border border-slate-100">
                     <h2 className="text-2xl font-black text-slate-900 uppercase italic mb-10">Select Payment</h2>
                     
                     <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-3xl mb-8 flex items-start gap-4">
                        <Lock className="text-emerald-500 shrink-0" size={24} />
                        <div>
                          <h4 className="font-black text-slate-900 text-sm uppercase">100% Buyer Protection</h4>
                          <p className="text-xs text-slate-600 mt-1">Your payment is held securely until you confirm receipt of your order.</p>
                        </div>
                     </div>

                     <div className="space-y-4">
                        {[
                          { id: 'cod', label: 'Cash on Delivery', icon: Banknote, active: true, desc: "Pay cash at your doorstep when the rider arrives." },
                          { id: 'jazzcash', label: 'JazzCash / Easypaisa', icon: Wallet, active: true, desc: "Secure mobile wallet transfer." },
                        ].map((method) => (
                           <label key={method.id} className={`flex items-start p-6 border rounded-[30px] cursor-pointer transition-all ${paymentMethod === method.id ? 'border-accent bg-indigo-50/50 shadow-md ring-1 ring-accent' : 'border-slate-100 hover:border-slate-200'}`}>
                              <input type="radio" name="payment" checked={paymentMethod === method.id} onChange={() => { setPaymentMethod(method.id as any); calculateRisk(); }} className="w-6 h-6 text-accent mt-1" />
                              <div className="ml-6 flex-1">
                                 <div className="flex items-center gap-4 mb-2">
                                     <method.icon className="text-slate-900" size={24} />
                                     <span className="font-black text-slate-900 uppercase italic text-sm">{method.label}</span>
                                 </div>
                                 <p className="text-xs text-slate-500 font-medium">{method.desc}</p>
                              </div>
                           </label>
                        ))}
                     </div>
                     <button onClick={handlePlaceOrder} disabled={isProcessing} className="mt-12 w-full py-6 rounded-[24px] font-black uppercase text-white tracking-widest bg-accent hover:bg-indigo-700 transition-all shadow-2xl flex items-center justify-center gap-4 active:scale-95">
                        {isProcessing ? <Loader className="animate-spin" /> : `Place Order (Rs. ${finalTotal.toLocaleString()})`}
                     </button>
                </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[40px] shadow-premium border border-slate-100 sticky top-28">
                <h3 className="font-black text-slate-900 uppercase italic mb-6">Order Ledger</h3>
                <div className="space-y-6 mb-8 max-h-[300px] overflow-y-auto no-scrollbar">
                    {checkoutItems.map(item => (
                        <div key={item.id} className="flex gap-4">
                            <img src={item.image} className="w-16 h-16 rounded-2xl object-cover border border-slate-100" />
                            <div className="flex-1">
                                <h4 className="text-[10px] font-black text-slate-900 uppercase line-clamp-1 leading-tight">{item.name}</h4>
                                <div className="text-[10px] text-slate-400 font-bold mt-1">QTY: {item.quantity} × Rs. {(item.offerPrice || item.price).toLocaleString()}</div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="border-t border-slate-100 pt-6 space-y-4">
                    <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest"><span>Subtotal</span><span>Rs. {checkoutTotal.toLocaleString()}</span></div>
                    <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest"><span>Shipping</span><span>{shippingFee === 0 ? 'FREE' : `Rs. ${shippingFee}`}</span></div>
                    <div className="flex justify-between text-slate-900 font-black text-3xl pt-6 border-t border-slate-200 mt-4"><span>TOTAL</span><span>Rs. {finalTotal.toLocaleString()}</span></div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
