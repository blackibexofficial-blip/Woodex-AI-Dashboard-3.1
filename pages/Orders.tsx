
import React, { useState } from 'react';
import { MOCK_ORDERS, MOCK_PRODUCTS } from '../constants';
import { Status, Order, Product, OrderItem } from '../types';
import { Search, Filter, Eye, MoreVertical, Download, Plus, Store, Globe, ShoppingCart, DollarSign, X, Check, Trash2, ArrowRight } from 'lucide-react';

const Orders: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Web' | 'Showroom'>('All');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  
  // New Order State (POS)
  const [newOrder, setNewOrder] = useState<{customer: string; phone: string; items: OrderItem[]}>({
    customer: '',
    phone: '',
    items: []
  });
  const [productSearch, setProductSearch] = useState('');

  const filteredOrders = MOCK_ORDERS.filter(order => activeTab === 'All' || order.source === activeTab);

  const calculateMetrics = () => {
    const total = MOCK_ORDERS.reduce((sum, o) => sum + o.total, 0);
    const webCount = MOCK_ORDERS.filter(o => o.source === 'Web').length;
    const showroomCount = MOCK_ORDERS.filter(o => o.source === 'Showroom').length;
    return { total, webCount, showroomCount };
  };

  const metrics = calculateMetrics();

  // POS Handlers
  const handleAddItem = (product: Product) => {
    setNewOrder(prev => {
      const existing = prev.items.find(i => i.id === product.id);
      if (existing) {
        return {
          ...prev,
          items: prev.items.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
        };
      }
      return {
        ...prev,
        items: [...prev.items, { id: product.id, name: product.name, price: product.price, qty: 1 }]
      };
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setNewOrder(prev => ({
      ...prev,
      items: prev.items.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    }));
  };

  const handleRemoveItem = (id: string) => {
    setNewOrder(prev => ({
      ...prev,
      items: prev.items.filter(i => i.id !== id)
    }));
  };

  const calculateNewOrderTotal = () => {
    return newOrder.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  };

  const handleCreateOrder = () => {
    // In a real app, this would dispatch an API call
    alert('Order Created Successfully! (Mock)');
    setShowCreateModal(false);
    setNewOrder({ customer: '', phone: '', items: [] });
  };

  const renderCreateModal = () => {
    if (!showCreateModal) return null;
    const filteredProducts = MOCK_PRODUCTS.filter(p => p.name.toLowerCase().includes(productSearch.toLowerCase()));

    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
        <div className="bg-[#1E1E1E] border border-woodex-600 rounded-xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden relative">
           <button onClick={() => setShowCreateModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X size={24}/></button>
           
           <div className="p-6 border-b border-woodex-600 bg-[#252525]">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Store size={20} className="text-[#78be20]" /> New Showroom Order (POS)
              </h3>
           </div>

           <div className="flex-1 flex overflow-hidden">
              {/* Product Catalog */}
              <div className="w-1/2 p-6 border-r border-woodex-600 flex flex-col">
                 <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                    <input 
                      type="text" 
                      placeholder="Search Products..." 
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="w-full bg-[#121212] border border-woodex-600 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-[#78be20] outline-none"
                    />
                 </div>
                 <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                    {filteredProducts.map(product => (
                       <div key={product.id} className="p-3 bg-[#252525] border border-woodex-600 rounded-lg flex justify-between items-center group hover:border-[#78be20] transition-colors cursor-pointer" onClick={() => handleAddItem(product)}>
                          <div>
                             <div className="font-medium text-white text-sm">{product.name}</div>
                             <div className="text-xs text-gray-500">Stock: {product.stock}</div>
                          </div>
                          <div className="text-right">
                             <div className="font-bold text-[#78be20]">Rs {product.price.toLocaleString()}</div>
                             <button className="mt-1 text-xs bg-[#78be20]/20 text-[#78be20] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">Add</button>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>

              {/* Order Summary */}
              <div className="w-1/2 p-6 flex flex-col bg-[#121212]">
                 <div className="mb-6 space-y-3">
                    <input 
                      type="text" 
                      placeholder="Customer Name" 
                      value={newOrder.customer}
                      onChange={(e) => setNewOrder({...newOrder, customer: e.target.value})}
                      className="w-full bg-[#1E1E1E] border border-woodex-600 rounded px-3 py-2 text-sm text-white"
                    />
                    <input 
                      type="text" 
                      placeholder="Phone Number" 
                      value={newOrder.phone}
                      onChange={(e) => setNewOrder({...newOrder, phone: e.target.value})}
                      className="w-full bg-[#1E1E1E] border border-woodex-600 rounded px-3 py-2 text-sm text-white"
                    />
                 </div>

                 <div className="flex-1 overflow-y-auto mb-4 custom-scrollbar">
                    <table className="w-full text-sm text-left">
                       <thead className="text-xs text-gray-500 uppercase border-b border-woodex-600">
                          <tr>
                             <th className="pb-2">Item</th>
                             <th className="pb-2 text-center">Qty</th>
                             <th className="pb-2 text-right">Total</th>
                             <th className="pb-2"></th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-woodex-600">
                          {newOrder.items.map(item => (
                             <tr key={item.id}>
                                <td className="py-3 text-white">{item.name}</td>
                                <td className="py-3 flex justify-center items-center gap-2">
                                   <button onClick={() => handleUpdateQty(item.id, -1)} className="w-6 h-6 bg-[#252525] rounded flex items-center justify-center hover:bg-[#333]">-</button>
                                   <span className="w-4 text-center">{item.qty}</span>
                                   <button onClick={() => handleUpdateQty(item.id, 1)} className="w-6 h-6 bg-[#252525] rounded flex items-center justify-center hover:bg-[#333]">+</button>
                                </td>
                                <td className="py-3 text-right">{(item.price * item.qty).toLocaleString()}</td>
                                <td className="py-3 text-right">
                                   <button onClick={() => handleRemoveItem(item.id)} className="text-red-400 hover:text-red-300"><Trash2 size={14}/></button>
                                </td>
                             </tr>
                          ))}
                          {newOrder.items.length === 0 && (
                             <tr><td colSpan={4} className="py-8 text-center text-gray-500 italic">No items added yet.</td></tr>
                          )}
                       </tbody>
                    </table>
                 </div>

                 <div className="pt-4 border-t border-woodex-600">
                    <div className="flex justify-between items-center text-lg font-bold text-white mb-4">
                       <span>Total</span>
                       <span>Rs {calculateNewOrderTotal().toLocaleString()}</span>
                    </div>
                    <button 
                      onClick={handleCreateOrder}
                      disabled={newOrder.items.length === 0 || !newOrder.customer}
                      className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 ${
                         newOrder.items.length === 0 || !newOrder.customer 
                         ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                         : 'bg-[#78be20] hover:bg-[#68a61b] text-white shadow-lg'
                      }`}
                    >
                       <Check size={20} /> Complete Order
                    </button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {renderCreateModal()}
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Order Management</h2>
          <p className="text-gray-400 text-sm mt-1">Unified system for Web & Showroom orders.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#78be20] hover:bg-[#68a61b] rounded-lg text-white font-medium transition-colors shadow-lg shadow-[#78be20]/20"
          >
            <Plus size={16} /> New Showroom Order
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-[#1E1E1E] p-6 rounded-xl border border-woodex-600 flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg"><ShoppingCart size={24} /></div>
            <div>
               <div className="text-sm text-gray-400">Total Revenue</div>
               <div className="text-2xl font-bold text-white">Rs {(metrics.total / 1000000).toFixed(2)}M</div>
            </div>
         </div>
         <div className="bg-[#1E1E1E] p-6 rounded-xl border border-woodex-600 flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-lg"><Globe size={24} /></div>
            <div>
               <div className="text-sm text-gray-400">Web Orders</div>
               <div className="text-2xl font-bold text-white">{metrics.webCount}</div>
            </div>
         </div>
         <div className="bg-[#1E1E1E] p-6 rounded-xl border border-woodex-600 flex items-center gap-4">
            <div className="p-3 bg-[#78be20]/10 text-[#78be20] rounded-lg"><Store size={24} /></div>
            <div>
               <div className="text-sm text-gray-400">Showroom Sales</div>
               <div className="text-2xl font-bold text-white">{metrics.showroomCount}</div>
            </div>
         </div>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center bg-[#1E1E1E] p-2 rounded-lg border border-woodex-600">
         <div className="flex gap-2">
            {['All', 'Web', 'Showroom'].map((tab) => (
               <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                     activeTab === tab 
                     ? 'bg-[#78be20] text-white shadow-md' 
                     : 'text-gray-400 hover:text-white hover:bg-[#252525]'
                  }`}
               >
                  {tab}
               </button>
            ))}
         </div>
         <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="Search orders..." 
              className="bg-[#252525] border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-300 focus:outline-none focus:border-[#78be20] w-64"
            />
         </div>
      </div>

      {/* Orders Table */}
      <div className="bg-[#1E1E1E] rounded-xl border border-woodex-600 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="bg-[#252525] text-xs uppercase font-semibold border-b border-woodex-600">
              <tr>
                <th className="px-6 py-4">Source</th>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-woodex-600">
              {filteredOrders.map((order) => (
                <React.Fragment key={order.id}>
                <tr className="hover:bg-[#252525]/50 transition-colors group cursor-pointer" onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}>
                  <td className="px-6 py-4">
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center ${order.source === 'Web' ? 'bg-purple-500/10 text-purple-400' : 'bg-[#78be20]/10 text-[#78be20]'}`}>
                        {order.source === 'Web' ? <Globe size={16} /> : <Store size={16} />}
                     </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-white">{order.id}</td>
                  <td className="px-6 py-4 text-blue-400">{order.customer}</td>
                  <td className="px-6 py-4">{order.date}</td>
                  <td className="px-6 py-4 text-white font-bold">Rs {order.total.toLocaleString()}</td>
                  <td className="px-6 py-4">
                     <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                        order.paymentStatus === 'Paid' ? 'bg-green-500/10 text-green-400' : 
                        order.paymentStatus === 'Unpaid' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'
                     }`}>
                        {order.paymentStatus}
                     </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      order.status === Status.Completed || order.status === Status.Delivered ? 'bg-green-500/10 text-green-400' : 
                      order.status === Status.Pending ? 'bg-yellow-500/10 text-yellow-400' : 
                      order.status === Status.InTransit ? 'bg-blue-500/10 text-blue-400' :
                      'bg-gray-500/10 text-gray-400'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-[#333] rounded-full text-gray-400 hover:text-white transition-colors">
                        {expandedOrder === order.id ? <ArrowRight size={16} className="rotate-90" /> : <ArrowRight size={16} />}
                    </button>
                  </td>
                </tr>
                {expandedOrder === order.id && (
                   <tr className="bg-[#1a1a1a]">
                      <td colSpan={8} className="px-6 py-4 border-b border-woodex-600">
                         <div className="pl-14">
                            <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Order Details</h4>
                            <div className="grid grid-cols-2 gap-8">
                               <div>
                                  {order.items.map((item, idx) => (
                                     <div key={idx} className="flex justify-between text-sm py-1 border-b border-gray-800 last:border-0">
                                        <span className="text-white">{item.name} <span className="text-gray-500">x{item.qty}</span></span>
                                        <span className="text-gray-400">Rs {(item.price * item.qty).toLocaleString()}</span>
                                     </div>
                                  ))}
                                  <div className="flex justify-between text-sm font-bold text-white mt-2 pt-2 border-t border-gray-700">
                                     <span>Total</span>
                                     <span>Rs {order.total.toLocaleString()}</span>
                                  </div>
                               </div>
                               <div className="text-sm space-y-2 text-gray-400">
                                  <div><span className="text-gray-500">Customer:</span> {order.customer}</div>
                                  <div><span className="text-gray-500">Source:</span> {order.source}</div>
                                  <div><span className="text-gray-500">Tracking:</span> {order.status === 'In Transit' ? 'WX-888-TRK' : 'Pending'}</div>
                                  <div className="flex gap-2 mt-4">
                                     <button className="px-3 py-1.5 bg-[#252525] border border-gray-700 rounded hover:text-white flex items-center gap-2"><Eye size={14}/> View Invoice</button>
                                     <button className="px-3 py-1.5 bg-[#252525] border border-gray-700 rounded hover:text-white flex items-center gap-2"><Download size={14}/> Download</button>
                                  </div>
                               </div>
                            </div>
                         </div>
                      </td>
                   </tr>
                )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
