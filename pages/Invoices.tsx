
import React, { useState } from 'react';
import { MOCK_EQUOTATIONS } from '../constants';
import { EQuotation } from '../types';
import { Eye, Printer, Download, Search, Filter, ArrowLeft, ReceiptText, AlertTriangle, Plus } from 'lucide-react';

const Invoices: React.FC = () => {
  const [selectedInvoice, setSelectedInvoice] = useState<EQuotation | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Filter only Invoice types
  const invoices = MOCK_EQUOTATIONS.filter(q => {
    const isInvoice = q.type === 'INVOICE';
    const matchesSearch = q.clientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          q.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (q.puNumber && q.puNumber.includes(searchQuery));
    const matchesFilter = activeFilter === 'All' || q.status === activeFilter || (activeFilter === 'Due' && q.financials.balance! > 0);
    return isInvoice && matchesSearch && matchesFilter;
  });

  // Calculate Totals
  const totalValue = invoices.reduce((sum, inv) => sum + inv.financials.subtotal, 0);
  const totalReceived = invoices.reduce((sum, inv) => sum + (inv.financials.receivedAmount || 0), 0);
  const totalBalance = invoices.reduce((sum, inv) => sum + (inv.financials.balance || 0), 0);

  // Helper to determine if Invoice is "Due" or "Risk" based on balance
  const isOverdue = (inv: EQuotation) => {
      // Mock logic: If balance > 0 and date is older than 30 days (simplified)
      // In real app, check due date
      return inv.financials.balance! > 0;
  };

  // --- Invoice Template Component (Reused/Simplified) ---
  const InvoiceTemplate: React.FC<{ data: EQuotation }> = ({ data }) => {
    return (
      <div className="bg-white text-black p-8 max-w-[210mm] mx-auto shadow-2xl min-h-[297mm] relative print:shadow-none print:w-full print:m-0">
        {/* Print Styles Injection */}
        <style>
          {`
            @media print {
              body * {
                visibility: hidden;
              }
              .invoice-print-area, .invoice-print-area * {
                visibility: visible;
              }
              .invoice-print-area {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                margin: 0;
                padding: 0;
                box-shadow: none;
              }
              @page {
                margin: 0;
                size: auto;
              }
            }
          `}
        </style>
        
        <div className="invoice-print-area">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#8dc63f] rounded-full flex items-center justify-center text-white font-bold text-2xl border-4 border-[#d1e8a8]">
                W
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#1e3a8a]">WoodEx Furniture</h1>
                <p className="text-sm text-gray-600">LG 89 Zainab Tower, Model Town, Link Road, Lahore</p>
                <p className="text-sm font-bold text-gray-800">93 322 4000768</p>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-3xl font-bold text-gray-400 uppercase tracking-wider">Invoice</h2>
              <div className="mt-2 inline-block border-b-2 border-gray-300 pb-1">
                <span className="font-bold text-[#1e3a8a] text-lg">{data.id}</span>
              </div>
              <div className="flex justify-end bg-gray-200 mt-2 px-2 py-1 rounded-t-md">
                <div className="text-xs font-bold mr-2">Date</div>
                <div className="text-xs">{data.date}</div>
              </div>
              {data.puNumber && (
                  <div className="text-xs mt-1 text-gray-600">PU#: {data.puNumber}</div>
              )}
            </div>
          </div>

          {/* Client Info */}
          <div className="mb-6 pl-2">
            <div className="grid grid-cols-[100px_1fr] gap-y-1">
              <div className="font-bold text-gray-700">Bill To:</div>
              <div className="font-bold">{data.clientName}</div>
              <div className="font-bold text-gray-700">Location:</div>
              <div>{data.location}</div>
            </div>
          </div>

          {/* Table */}
          <div className="mb-6">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#458926] text-white uppercase text-sm">
                  <th className="py-2 px-2 text-center w-12 border border-[#458926]">Sr</th>
                  <th className="py-2 px-2 text-left w-32 border border-[#458926]">Item</th>
                  <th className="py-2 px-2 text-left border border-[#458926]">DESCRIPTION</th>
                  <th className="py-2 px-2 text-center w-16 border border-[#458926]">QTY</th>
                  <th className="py-2 px-2 text-right w-28 border border-[#458926]">UNIT PRICE</th>
                  <th className="py-2 px-2 text-right w-28 border border-[#458926]">TOTAL</th>
                </tr>
              </thead>
              <tbody>
                {data.items.length > 0 ? data.items.map((item, idx) => (
                  <tr key={idx} className="text-sm">
                    <td className="border border-black px-2 py-3 text-center">{item.srNo}</td>
                    <td className="border border-black px-2 py-3 font-bold">{item.item}</td>
                    <td className="border border-black px-2 py-3">{item.description}</td>
                    <td className="border border-black px-2 py-3 text-center">{item.qty}</td>
                    <td className="border border-black px-2 py-3 text-right">{item.unitPrice.toLocaleString()}</td>
                    <td className="border border-black px-2 py-3 text-right">{item.total.toLocaleString()}</td>
                  </tr>
                )) : (
                    // If items empty (from mock csv import), show placeholder row for Total Amount context
                    <tr className="text-sm">
                        <td className="border border-black px-2 py-3 text-center">1</td>
                        <td className="border border-black px-2 py-3 font-bold">Furniture/Services</td>
                        <td className="border border-black px-2 py-3">As per agreement</td>
                        <td className="border border-black px-2 py-3 text-center">1</td>
                        <td className="border border-black px-2 py-3 text-right">{data.financials.subtotal.toLocaleString()}</td>
                        <td className="border border-black px-2 py-3 text-right">{data.financials.subtotal.toLocaleString()}</td>
                    </tr>
                )}
                {/* Filler Rows */}
                {[...Array(Math.max(0, 5 - (data.items.length || 1)))].map((_, i) => (
                  <tr key={`fill-${i}`} className="h-8">
                      <td className="border border-black"></td><td className="border border-black"></td><td className="border border-black"></td>
                      <td className="border border-black"></td><td className="border border-black"></td><td className="border border-black"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Financials */}
          <div className="flex justify-end mb-8">
            <div className="w-64">
              <div className="flex justify-between py-1 px-2 font-bold text-gray-800 text-sm">
                <span>Total Amount</span>
                <span>Rs: {data.financials.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-1 px-2 border-b border-gray-300 text-sm">
                <span className="font-bold text-gray-700">Rent</span>
                <span>Rs: {data.financials.rent || 0}</span>
              </div>
              <div className="flex justify-between py-1 px-2 border-b border-gray-300 text-sm">
                <span className="font-bold text-gray-700">Recieved</span>
                <span>Rs: {data.financials.receivedAmount?.toLocaleString() || 0}</span>
              </div>
              <div className="flex justify-between py-2 px-2 font-bold text-black text-lg bg-gray-100 mt-1">
                <span>Balance Due</span>
                <span>Rs: {data.financials.balance?.toLocaleString() || 0}</span>
              </div>
            </div>
          </div>

          {/* Terms Footer */}
          <div className="mt-auto text-sm text-gray-800 border-t-2 border-[#8dc63f] pt-4">
            <div className="grid grid-cols-[160px_1fr] gap-y-1 mb-8">
                <div className="font-bold">Delivery Date</div>
                <div>{data.deliveryDate || '-'}</div>
                <div className="font-bold">Note</div>
                <div>{data.invoiceNote || 'Thank you for your business.'}</div>
            </div>
            
            <div className="bg-gray-300 text-center font-bold py-1 text-xs uppercase">
              WoodEx Furniture - Premium Quality Guarantee
            </div>
          </div>
          
          {/* Footer Green Bar */}
          <div className="absolute bottom-0 right-0 w-1/3 h-4 bg-[#458926]"></div>
        </div>
      </div>
    );
  };

  if (selectedInvoice) {
    return (
      <div className="space-y-6">
         <div className="flex items-center justify-between">
            <button onClick={() => setSelectedInvoice(null)} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <ArrowLeft size={20} /> Back to Invoices
            </button>
            <div className="flex gap-3">
               <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 bg-[#78be20] hover:bg-[#68a61b] text-white rounded-lg transition-colors shadow-lg">
                  <Printer size={18} /> Print Invoice
               </button>
               <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 bg-[#252525] text-white border border-woodex-600 rounded-lg hover:bg-[#333] transition-colors">
                  <Download size={18} /> Download PDF
               </button>
            </div>
         </div>
         <div className="overflow-auto py-8 bg-gray-100 rounded-xl border border-woodex-600">
            <InvoiceTemplate data={selectedInvoice} />
         </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Invoice System</h2>
          <p className="text-gray-400 mt-1">Manage payments and track invoice status.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-[#78be20] hover:bg-[#68a61b] rounded-lg text-white font-medium transition-colors shadow-lg shadow-[#78be20]/20">
          <Plus size={18} /> New Invoice
        </button>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 rounded-xl overflow-hidden text-center">
         <div className="bg-[#2c7a7b] p-6">
            <div className="text-sm font-medium text-white/80 uppercase tracking-wider mb-1">Total Revenue</div>
            <div className="text-2xl font-bold text-white">Rs {totalValue.toLocaleString()}</div>
         </div>
         <div className="bg-[#38b2ac] p-6">
            <div className="text-sm font-medium text-white/80 uppercase tracking-wider mb-1">Paid</div>
            <div className="text-2xl font-bold text-white">Rs {totalReceived.toLocaleString()}</div>
         </div>
         <div className="bg-[#4a5568] p-6">
            <div className="text-sm font-medium text-white/80 uppercase tracking-wider mb-1">Balance Due</div>
            <div className="text-2xl font-bold text-white">Rs {totalBalance.toLocaleString()}</div>
         </div>
      </div>

      {/* Toolbar */}
      <div className="flex gap-3 bg-[#1E1E1E] p-2 rounded-lg border border-woodex-600 items-center">
         <div className="flex items-center gap-2 px-3 py-1.5 bg-[#78be20] text-black font-bold rounded text-sm">
            <ReceiptText size={16} /> Total: {invoices.length}
         </div>
         <div className="h-6 w-[1px] bg-gray-700 mx-2"></div>
         
         <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
            <input 
                type="text" 
                placeholder="Search Invoice #, Company, PU..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#252525] border border-gray-700 rounded-lg pl-9 pr-3 py-1.5 text-sm text-white w-full focus:border-[#78be20] outline-none" 
            />
         </div>
         
         <div className="flex gap-2">
            {['All', 'Due', 'Paid', 'Partially Payment', 'After Delivery'].map(filter => (
                <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        activeFilter === filter 
                        ? 'bg-white text-black' 
                        : 'bg-[#252525] text-gray-400 hover:text-white border border-gray-700'
                    }`}
                >
                    {filter}
                </button>
            ))}
         </div>
      </div>

      {/* Invoice Table */}
      <div className="bg-[#1E1E1E] border border-woodex-600 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400 whitespace-nowrap">
            <thead className="bg-[#2c7a7b] text-white text-xs uppercase font-semibold">
              <tr>
                <th className="px-4 py-3">Sr</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">PU#</th>
                <th className="px-4 py-3">Invoice#</th>
                <th className="px-4 py-3">Company</th>
                <th className="px-4 py-3 text-right">Total Payment</th>
                <th className="px-4 py-3 text-right">Receive Payment</th>
                <th className="px-4 py-3 text-right">Balance</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-center">Deliver Date</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-woodex-600">
              {invoices.map((inv, index) => {
                const due = isOverdue(inv);
                return (
                <tr key={inv.id} className={`hover:bg-[#252525] transition-colors group ${due ? 'bg-red-900/10' : ''}`}>
                  <td className="px-4 py-3 text-center font-mono text-gray-500">{index + 1}</td>
                  <td className="px-4 py-3">{inv.date}</td>
                  <td className="px-4 py-3 font-mono text-gray-300">{inv.puNumber || '-'}</td>
                  <td className="px-4 py-3 font-bold text-white">{inv.id}</td>
                  <td className="px-4 py-3 text-white">{inv.clientName}</td>
                  <td className="px-4 py-3 text-right font-medium">Rs {inv.financials.subtotal.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-gray-300">Rs {inv.financials.receivedAmount?.toLocaleString() || 0}</td>
                  <td className={`px-4 py-3 text-right font-bold ${due ? 'text-red-400' : 'text-white'}`}>
                    Rs {inv.financials.balance?.toLocaleString() || 0}
                    {due && <div className="text-[10px] text-red-500 font-normal">Overdue</div>}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                        inv.status === 'Paid' ? 'bg-[#78be20]/20 text-[#78be20]' :
                        inv.status === 'Partially Payment' ? 'bg-blue-500/20 text-blue-400' :
                        inv.status === 'After Delivery' ? 'bg-orange-500/20 text-orange-400' :
                        'bg-gray-700 text-gray-400'
                    }`}>
                        {inv.status}
                    </span>
                  </td>
                  <td className={`px-4 py-3 text-center ${inv.status === 'After Delivery' ? 'text-orange-400 font-bold' : ''}`}>
                    {inv.deliveryDate}
                  </td>
                  <td className="px-4 py-3 text-center">
                     <button 
                        onClick={() => setSelectedInvoice(inv)}
                        className="p-1.5 bg-[#252525] hover:bg-[#333] border border-gray-700 rounded text-gray-300 hover:text-white transition-colors"
                        title="View Invoice"
                     >
                        <Eye size={16} />
                     </button>
                  </td>
                </tr>
              )})}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Invoices;
