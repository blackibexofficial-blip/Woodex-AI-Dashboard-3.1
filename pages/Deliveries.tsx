
import React, { useState } from 'react';
import { MOCK_DELIVERIES } from '../constants';
import { Status, Delivery } from '../types';
import { 
  Truck, MapPin, Clock, CheckCircle2, Circle, X, 
  MessageCircle, Box, Calendar, Search, RefreshCw, 
  Shield, BadgeCheck, PackageCheck, Headphones, ArrowRight
} from 'lucide-react';

const Deliveries: React.FC = () => {
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Metrics Calculation
  const total = MOCK_DELIVERIES.length;
  const pending = MOCK_DELIVERIES.filter(d => d.status === Status.Pending || d.status === Status.Scheduled).length;
  const inTransit = MOCK_DELIVERIES.filter(d => d.status === Status.InTransit).length;
  const delivered = MOCK_DELIVERIES.filter(d => d.status === Status.Delivered).length;

  const filteredDeliveries = MOCK_DELIVERIES.filter(d => 
    d.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (d.trackingCode && d.trackingCode.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleStep = (index: number) => {
    if (!selectedDelivery || !selectedDelivery.timeline) return;
    
    // Create a deep copy to avoid mutation issues
    const newTimeline = selectedDelivery.timeline.map(t => ({...t}));
    const targetState = !newTimeline[index].completed;
    
    // If marking as complete, ensure all previous are complete
    if (targetState) {
        for (let i = 0; i <= index; i++) {
            if (!newTimeline[i].completed) {
                newTimeline[i].completed = true;
                if (!newTimeline[i].time || newTimeline[i].time === '-') {
                    newTimeline[i].time = new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
                }
            }
        }
    } else {
        // If marking incomplete, ensure all future are incomplete
        for (let i = index; i < newTimeline.length; i++) {
            newTimeline[i].completed = false;
            if (i > 0) newTimeline[i].time = '-'; // Reset time for future steps
        }
    }

    // Update main status based on the latest completed step
    let newStatus = Status.Pending;
    const lastCompleted = newTimeline.filter(t => t.completed).pop();
    if (lastCompleted) {
        if (lastCompleted.status === 'Delivered') newStatus = Status.Delivered;
        else if (lastCompleted.status === 'Dispatched') newStatus = Status.InTransit;
        else if (lastCompleted.status === 'Production') newStatus = Status.Processing;
        else newStatus = Status.Pending;
    }

    const updatedDelivery = { ...selectedDelivery, timeline: newTimeline, status: newStatus };
    setSelectedDelivery(updatedDelivery);
  };

  const handleSendWhatsAppUpdate = () => {
      if (!selectedDelivery) return;
      const currentStep = selectedDelivery.timeline?.filter(t => t.completed).pop();
      const currentStatus = currentStep?.status || 'Order Placed';
      
      const message = `*WoodEx Delivery Update* 🚚\n\nHello ${selectedDelivery.customer},\n\nYour order *#${selectedDelivery.orderId}* has moved to: *${currentStatus.toUpperCase()}*.\n\n📅 Time: ${currentStep?.time}\n📍 Location: ${selectedDelivery.address}\n\nTrack full details here: https://woodex.ai/track/${selectedDelivery.trackingCode}\n\nThank you for choosing WoodEx!`;
      
      const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
  };

  const renderTrackingModal = () => {
    if (!selectedDelivery || !selectedDelivery.timeline) return null;

    const currentStepIndex = selectedDelivery.timeline.filter(t => t.completed).length - 1;
    const currentStatusName = selectedDelivery.timeline[currentStepIndex]?.status || 'Pending';

    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
         <div className="bg-[#1E1E1E] border border-woodex-600 rounded-xl max-w-md w-full p-0 relative overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            {/* Header */}
            <div className="p-5 flex justify-between items-start bg-[#252525] border-b border-woodex-600">
                <div>
                    <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                        <Truck size={20} className="text-[#78be20]" /> Track Delivery
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">Order <span className="text-white font-mono">#{selectedDelivery.orderId}</span></p>
                </div>
                <button onClick={() => setSelectedDelivery(null)} className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-[#333] rounded-full"><X size={20}/></button>
            </div>

            {/* Timeline */}
            <div className="px-8 py-6 bg-[#1E1E1E]">
               {selectedDelivery.timeline.map((step, idx) => {
                  const isCompleted = step.completed;
                  const isNext = idx === currentStepIndex + 1;

                  return (
                  <div key={idx} className="flex gap-4 relative pb-10 last:pb-0 group" >
                     {/* Line connector */}
                     {idx !== selectedDelivery.timeline!.length - 1 && (
                        <div className={`absolute left-[11px] top-8 bottom-[-8px] w-0.5 transition-colors duration-300 ${isCompleted ? 'bg-[#78be20]' : 'bg-gray-800'}`}></div>
                     )}
                     
                     {/* Icon/Dot */}
                     <div 
                        onClick={() => toggleStep(idx)}
                        className={`w-6 h-6 rounded-full flex items-center justify-center z-10 flex-shrink-0 cursor-pointer transition-all duration-300 ring-4 ring-[#1E1E1E] ${
                            isCompleted ? 'bg-[#78be20] text-black scale-110' : 
                            isNext ? 'bg-gray-700 text-gray-400 border-2 border-gray-600 hover:border-[#78be20]' :
                            'bg-gray-800 text-gray-600'
                        }`}
                     >
                        {isCompleted ? <CheckCircle2 size={16} /> : <Circle size={12} />}
                     </div>

                     {/* Text Content */}
                     <div className={`pt-0.5 cursor-pointer ${!isCompleted && !isNext ? 'opacity-50' : 'opacity-100'}`} onClick={() => toggleStep(idx)}>
                        <div className={`text-sm font-bold transition-colors ${isCompleted ? 'text-white' : 'text-gray-400'}`}>
                            {step.status}
                        </div>
                        <div className="text-xs text-gray-500 font-mono mt-1 flex items-center gap-2">
                            {isCompleted ? (
                                <span className="text-[#78be20] flex items-center gap-1"><Clock size={10}/> {step.time}</span>
                            ) : (
                                <span>-</span>
                            )}
                        </div>
                     </div>
                  </div>
               )})}
            </div>

            {/* Actions */}
            <div className="p-5 bg-[#121212] border-t border-woodex-600 mt-2">
                <div className="flex items-center justify-between mb-4 text-xs text-gray-500">
                    <span>Current Status:</span>
                    <span className="text-[#78be20] font-bold uppercase">{currentStatusName}</span>
                </div>
               <button 
                onClick={handleSendWhatsAppUpdate}
                className="w-full py-3 bg-[#78be20] hover:bg-[#68a61b] text-white rounded-lg font-bold text-sm transition-all shadow-lg shadow-[#78be20]/20 flex items-center justify-center gap-2 active:scale-[0.98]"
               >
                 <MessageCircle size={18} /> Send '{currentStatusName}' Update
               </button>
            </div>
         </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {renderTrackingModal()}
      
      {/* Header & Intro */}
      <div>
        <h2 className="text-3xl font-bold text-white">Delivery Management</h2>
        <p className="text-gray-400 mt-1">Track and manage order deliveries, dispatch schedules, and logistics.</p>
      </div>

      {/* Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-[#1E1E1E] p-6 rounded-xl border border-woodex-600 flex items-center justify-between">
           <div>
              <div className="text-sm text-gray-400">Total Deliveries</div>
              <div className="text-3xl font-bold text-white mt-1">{total}</div>
           </div>
           <Box size={32} className="text-gray-600" />
        </div>
        <div className="bg-[#1E1E1E] p-6 rounded-xl border border-woodex-600 flex items-center justify-between">
           <div>
              <div className="text-sm text-gray-400">Pending</div>
              <div className="text-3xl font-bold text-yellow-500 mt-1">{pending}</div>
           </div>
           <Calendar size={32} className="text-yellow-500/50" />
        </div>
        <div className="bg-[#1E1E1E] p-6 rounded-xl border border-woodex-600 flex items-center justify-between">
           <div>
              <div className="text-sm text-gray-400">In Transit</div>
              <div className="text-3xl font-bold text-blue-500 mt-1">{inTransit}</div>
           </div>
           <Truck size={32} className="text-blue-500/50" />
        </div>
        <div className="bg-[#1E1E1E] p-6 rounded-xl border border-woodex-600 flex items-center justify-between">
           <div>
              <div className="text-sm text-gray-400">Delivered</div>
              <div className="text-3xl font-bold text-[#78be20] mt-1">{delivered}</div>
           </div>
           <CheckCircle2 size={32} className="text-[#78be20]/50" />
        </div>
      </div>

      {/* Main Content: Table */}
      <div className="bg-[#1E1E1E] border border-woodex-600 rounded-xl overflow-hidden">
         <div className="p-4 border-b border-woodex-600 bg-[#252525] flex justify-between items-center">
            <div className="relative flex-1 max-w-lg">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                    type="text" 
                    placeholder="Search by tracking number, order number, or customer..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#1E1E1E] border border-woodex-600 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-[#78be20] outline-none" 
                />
            </div>
            <div className="flex items-center gap-3">
               <select className="bg-[#1E1E1E] border border-woodex-600 rounded-lg px-3 py-2 text-sm text-gray-300 outline-none">
                  <option>All Deliveries</option>
                  <option>Pending</option>
                  <option>In Transit</option>
                  <option>Delivered</option>
               </select>
               <button className="flex items-center gap-2 px-3 py-2 bg-[#1E1E1E] border border-woodex-600 rounded-lg text-sm text-gray-300 hover:text-white transition-colors">
                  <RefreshCw size={16} /> Refresh
               </button>
            </div>
         </div>
         
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-400">
               <thead className="bg-[#1a1a1a] text-xs uppercase font-semibold border-b border-woodex-600 text-gray-500">
                  <tr>
                     <th className="px-6 py-4">Order Number</th>
                     <th className="px-6 py-4">Customer</th>
                     <th className="px-6 py-4">Tracking Number</th>
                     <th className="px-6 py-4">Courier / Driver</th>
                     <th className="px-6 py-4">Delivery Type</th>
                     <th className="px-6 py-4">Status</th>
                     <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-woodex-600">
                  {filteredDeliveries.map((delivery) => (
                     <tr key={delivery.id} className="hover:bg-[#252525]/50 transition-colors">
                        <td className="px-6 py-4 font-mono text-white">{delivery.orderId}</td>
                        <td className="px-6 py-4">
                           <div className="font-medium text-white">{delivery.customer}</div>
                           <div className="text-xs text-gray-500">{delivery.address}</div>
                        </td>
                        <td className="px-6 py-4 text-[#78be20] font-mono text-xs">{delivery.trackingCode || 'Pending'}</td>
                        <td className="px-6 py-4">{delivery.driver}</td>
                        <td className="px-6 py-4">Standard</td>
                        <td className="px-6 py-4">
                           <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                              delivery.status === Status.Delivered ? 'bg-[#78be20]/10 text-[#78be20]' :
                              delivery.status === Status.InTransit ? 'bg-blue-500/10 text-blue-400' :
                              'bg-yellow-500/10 text-yellow-400'
                           }`}>
                              {delivery.status}
                           </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <button onClick={() => setSelectedDelivery(delivery)} className="text-xs font-bold text-[#78be20] hover:underline flex items-center justify-end gap-1">
                              Track <ArrowRight size={12} />
                           </button>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      {/* Service Standards & Process (Website Content Integration) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8 border-t border-woodex-600">
         {/* Why Choose Us */}
         <div className="lg:col-span-1 space-y-6">
            <h3 className="text-xl font-bold text-white">Why Choose WoodEx Delivery</h3>
            <div className="grid grid-cols-1 gap-4">
               {[
                  { icon: Truck, title: 'Pakistan-Wide Coverage', desc: 'Delivery to all major cities.' },
                  { icon: Shield, title: 'Fully Insured Transit', desc: 'Your furniture is protected.' },
                  { icon: PackageCheck, title: 'White Glove Service', desc: 'Unpacking and expert assembly.' },
                  { icon: Headphones, title: 'Real-Time Support', desc: 'Track with SMS and email updates.' },
               ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-[#1E1E1E] rounded-xl border border-woodex-600">
                     <div className="p-3 bg-[#252525] rounded-lg text-[#78be20] h-fit">
                        <item.icon size={20} />
                     </div>
                     <div>
                        <h4 className="font-bold text-white text-sm">{item.title}</h4>
                        <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Delivery Process Visualization */}
         <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-white mb-6">Our Delivery Process</h3>
            <div className="bg-[#1E1E1E] border border-woodex-600 rounded-xl p-8">
               <div className="relative flex flex-col md:flex-row justify-between gap-8 md:gap-4">
                  {/* Connector Line */}
                  <div className="hidden md:block absolute top-6 left-0 w-full h-0.5 bg-gray-700 -z-0"></div>

                  {[
                     { step: 1, title: 'Order Confirmation', desc: 'Receive order details' },
                     { step: 2, title: 'Preparation', desc: 'Furniture packaged' },
                     { step: 3, title: 'Dispatch', desc: 'Team dispatched' },
                     { step: 4, title: 'Delivery', desc: 'Professional installation' },
                     { step: 5, title: 'Inspection', desc: 'Quality verification' },
                  ].map((item, i) => (
                     <div key={i} className="flex flex-col items-center text-center relative z-10">
                        <div className="w-12 h-12 rounded-full bg-[#78be20] flex items-center justify-center text-black font-bold text-lg mb-4 ring-4 ring-[#1E1E1E]">
                           {item.step}
                        </div>
                        <h4 className="font-bold text-white text-sm mb-1">{item.title}</h4>
                        <p className="text-xs text-gray-400 max-w-[120px]">{item.desc}</p>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Deliveries;
