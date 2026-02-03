
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Package, Clock, CheckCircle, Truck, XCircle, ArrowRight, Heart, User, Settings, RefreshCw, X, Upload } from 'lucide-react';
import { MOCK_ORDERS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import { isFeatureEnabled } from '../config/featureFlags';

const OrderHistory: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const { wishlist } = useWishlist();
  
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'settings'>((location.state as any)?.activeTab || 'orders');
  
  // Return Modal State
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [selectedOrderForReturn, setSelectedOrderForReturn] = useState<any>(null);
  const [returnForm, setReturnForm] = useState({
      reason: 'Damaged Product',
      condition: 'Good',
      description: '',
      images: [] as string[]
  });

  // Mock Orders
  const myOrders = MOCK_ORDERS; 

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Delivered': return 'text-green-600 bg-green-50 border-green-100';
      case 'Shipped': return 'text-blue-600 bg-blue-50 border-blue-100';
      case 'Processing': return 'text-orange-600 bg-orange-50 border-orange-100';
      case 'Cancelled': return 'text-red-600 bg-red-50 border-red-100';
      case 'Returned': return 'text-purple-600 bg-purple-50 border-purple-100';
      default: return 'text-gray-600 bg-gray-50 border-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'Delivered': return <CheckCircle size={16} />;
      case 'Shipped': return <Truck size={16} />;
      case 'Processing': return <Clock size={16} />;
      case 'Cancelled': return <XCircle size={16} />;
      case 'Returned': return <RefreshCw size={16} />;
      default: return <Package size={16} />;
    }
  };

  const openReturnModal = (order: any) => {
      setSelectedOrderForReturn(order);
      setIsReturnModalOpen(true);
  };

  const handleReturnSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      // In a real app: await api.post('/api/returns', { ...returnForm, orderId: selectedOrderForReturn.id });
      alert(`Return Request Submitted for Order #${selectedOrderForReturn.id}`);
      setIsReturnModalOpen(false);
      setReturnForm({ reason: 'Damaged Product', condition: 'Good', description: '', images: [] });
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                    <User size={32} />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
                    <p className="text-gray-500 text-sm">{user?.email}</p>
                </div>
            </div>
            <div className="flex gap-2">
                 <button 
                    onClick={() => setActiveTab('settings')}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition"
                 >
                    <Settings size={16} /> Edit Profile
                 </button>
            </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-gray-200/50 p-1 rounded-xl mb-8 w-fit">
            <button 
                onClick={() => setActiveTab('orders')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'orders' ? 'bg-white shadow-sm text-accent' : 'text-gray-600 hover:text-gray-900'}`}
            >
                <Package size={18} /> My Orders
            </button>
            <button 
                onClick={() => setActiveTab('wishlist')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'wishlist' ? 'bg-white shadow-sm text-red-500' : 'text-gray-600 hover:text-gray-900'}`}
            >
                <Heart size={18} /> Wishlist ({wishlist.length})
            </button>
        </div>

        {/* --- ORDERS TAB CONTENT --- */}
        {activeTab === 'orders' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in duration-300">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-gray-900">Order History</h2>
                    <Link to="/shop" className="text-accent hover:underline text-sm font-medium">Shop more</Link>
                </div>
                {myOrders.length === 0 ? (
                    <div className="p-12 text-center">
                        <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Package className="text-gray-400" size={32} />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No orders yet</h3>
                        <p className="text-gray-500 mt-2">When you place an order, it will appear here.</p>
                        <Link to="/shop" className="mt-6 inline-block bg-accent text-white px-6 py-2 rounded-lg font-medium">Start Shopping</Link>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {myOrders.map((order) => (
                            <div key={order.id} className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                    <div>
                                        <div className="flex items-center gap-3">
                                            <span className="font-bold text-gray-900">{order.id}</span>
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border flex items-center gap-1 ${getStatusColor(order.status)}`}>
                                                {getStatusIcon(order.status)} {order.status}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1">Placed on {order.date}</p>
                                    </div>
                                    <div className="text-right flex items-center gap-4">
                                        <div>
                                            <p className="font-bold text-gray-900 text-lg">${order.amount.toFixed(2)}</p>
                                            <p className="text-xs text-gray-500">{order.paymentMethod} • {order.paymentStatus}</p>
                                        </div>
                                        {/* Return Button Logic */}
                                        {isFeatureEnabled('returns') && order.status === 'Delivered' && (
                                            <button 
                                                onClick={() => openReturnModal(order)}
                                                className="bg-gray-900 hover:bg-accent text-white px-3 py-1.5 rounded-md text-xs font-medium transition flex items-center gap-1"
                                            >
                                                <RefreshCw size={12} /> Return
                                            </button>
                                        )}
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-4 bg-gray-50/50 p-3 rounded-lg border border-gray-100">
                                    <div className="w-12 h-12 bg-gray-200 rounded-md overflow-hidden flex items-center justify-center text-gray-400">
                                        <Package size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900 text-sm">{order.productName}</p>
                                        <p className="text-xs text-gray-500">Qty: 1</p>
                                    </div>
                                    <button className="text-accent text-sm font-medium hover:underline">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        )}

        {/* --- WISHLIST TAB CONTENT --- */}
        {activeTab === 'wishlist' && (
            <div className="animate-in fade-in duration-300">
                {wishlist.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                        <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Heart className="text-red-300" size={32} />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">Your wishlist is empty</h3>
                        <p className="text-gray-500 mt-2">Save items you love to find them easily later.</p>
                        <Link to="/shop" className="mt-6 inline-block bg-accent text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600 transition">
                            Explore Products
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {wishlist.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        )}

        {/* --- SETTINGS TAB (Placeholder) --- */}
        {activeTab === 'settings' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 animate-in fade-in duration-300">
                <h2 className="text-lg font-bold text-gray-900 mb-6">Account Settings</h2>
                <p className="text-gray-500">Profile editing features coming soon...</p>
            </div>
        )}
        
        {/* --- RETURN MODAL --- */}
        {isReturnModalOpen && selectedOrderForReturn && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl w-full max-w-lg p-0 shadow-2xl max-h-[90vh] flex flex-col">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 rounded-t-2xl">
                        <h3 className="text-lg font-bold text-gray-900">Request Return</h3>
                        <button onClick={() => setIsReturnModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                            <X size={24} />
                        </button>
                    </div>
                    <div className="p-6 overflow-y-auto">
                        <div className="mb-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <p className="text-xs text-gray-500 uppercase font-bold">Product</p>
                            <p className="font-medium text-gray-900">{selectedOrderForReturn.productName}</p>
                            <p className="text-xs text-gray-500">Order ID: {selectedOrderForReturn.id}</p>
                        </div>
                        
                        <form id="returnForm" onSubmit={handleReturnSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-800 mb-1">Reason for Return</label>
                                <select 
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent outline-none"
                                    value={returnForm.reason}
                                    onChange={(e) => setReturnForm({...returnForm, reason: e.target.value})}
                                >
                                    <option>Damaged Product</option>
                                    <option>Wrong Item Sent</option>
                                    <option>Quality Not Good</option>
                                    <option>Size Issue</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-bold text-gray-800 mb-1">Condition</label>
                                <select 
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent outline-none"
                                    value={returnForm.condition}
                                    onChange={(e) => setReturnForm({...returnForm, condition: e.target.value})}
                                >
                                    <option>Good</option>
                                    <option>Damaged</option>
                                    <option>Opened</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-800 mb-1">Additional Comments</label>
                                <textarea 
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent outline-none resize-none"
                                    rows={3}
                                    value={returnForm.description}
                                    onChange={(e) => setReturnForm({...returnForm, description: e.target.value})}
                                    placeholder="Please describe the issue..."
                                ></textarea>
                            </div>
                            
                            <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:border-accent hover:bg-blue-50 transition">
                                <Upload size={20} className="mx-auto text-gray-400 mb-2" />
                                <span className="text-sm text-gray-600 font-medium">Upload Image Proof</span>
                            </div>
                        </form>
                    </div>
                    <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 rounded-b-2xl">
                         <button onClick={() => setIsReturnModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900">Cancel</button>
                         <button type="submit" form="returnForm" className="px-6 py-2 bg-accent text-white text-sm font-bold rounded-lg hover:bg-blue-600">Submit Request</button>
                    </div>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default OrderHistory;
