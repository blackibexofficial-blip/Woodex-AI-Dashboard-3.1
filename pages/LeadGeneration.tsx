
import React, { useState, useEffect } from 'react';
import { Lead, Status } from '../types';
import { DataService } from '../services/dataService';
import { 
    Plus, Search, Filter, Phone, MessageCircle, Calendar, 
    MoreVertical, X, Briefcase, Clock, LayoutGrid, List, CheckSquare, Square,
    Building, MapPin, Save, Loader2, Users, ArrowRight, Edit3
} from 'lucide-react';
import { MOCK_EQUOTATIONS, MOCK_ORDERS } from '../constants';

const LeadGeneration: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'SPREADSHEET' | 'KANBAN'>('SPREADSHEET');
  
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Bulk Action State
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [bulkActionType, setBulkActionType] = useState<'STATUS' | 'ASSIGNEE'>('STATUS');
  const [bulkValue, setBulkValue] = useState('');

  // New Lead Form State
  const [newLead, setNewLead] = useState<Partial<Lead>>({
    company: '', name: '', contact: '', designation: '', location: '',
    leadSource: 'New Lead', category: 'Furniture', assignee: 'Unassigned',
    quotationStatus: 'Pending', action: 'Call', status: Status.New
  });

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [leadSourceFilter, setLeadSourceFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [assigneeFilter, setAssigneeFilter] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    setIsLoading(true);
    const data = await DataService.getLeads();
    setLeads(data);
    setIsLoading(false);
  };

  // Helper to find related data for Client Tracking
  const getLinkedData = (companyName: string) => {
    if (!companyName) return { linkedQuotes: [], linkedOrders: [] };
    const normalizedName = companyName.trim().toLowerCase();
    const linkedQuotes = MOCK_EQUOTATIONS.filter(q => q.clientName.trim().toLowerCase() === normalizedName);
    const linkedOrders = MOCK_ORDERS.filter(o => o.customer.trim().toLowerCase() === normalizedName);
    return { linkedQuotes, linkedOrders };
  };

  const handleSaveLead = async () => {
    setIsSaving(true);
    // Auto-generate details
    const leadToSave: Lead = {
        id: `LD-${leads.length + 100}`,
        srNo: leads.length + 1,
        date: new Date().toLocaleDateString('en-GB'), // DD/MM/YYYY
        company: newLead.company || 'Unknown',
        name: newLead.name || 'Unknown',
        contact: newLead.contact || '',
        designation: newLead.designation || '',
        location: newLead.location || '',
        leadSource: newLead.leadSource || 'New Lead',
        category: newLead.category || 'Furniture',
        assignee: newLead.assignee || 'Unassigned',
        quotationStatus: newLead.quotationStatus || 'Pending',
        lastContact: new Date().toLocaleDateString('en-GB'),
        action: newLead.action || 'Call',
        meetingDate: '',
        notes: newLead.notes || '',
        status: Status.New,
        priority: 'Medium',
        value: '0'
    };

    await DataService.addLead(leadToSave);
    await loadLeads(); // Refresh from source
    setIsSaving(false);
    setShowAddModal(false);
    // Reset form
    setNewLead({
        company: '', name: '', contact: '', designation: '', location: '',
        leadSource: 'New Lead', category: 'Furniture', assignee: 'Unassigned',
        action: 'Call', quotationStatus: 'Pending'
    });
  };

  const toggleSelectLead = (id: string) => {
    if (selectedLeads.includes(id)) {
        setSelectedLeads(selectedLeads.filter(l => l !== id));
    } else {
        setSelectedLeads([...selectedLeads, id]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedLeads.length === filteredLeads.length) {
        setSelectedLeads([]);
    } else {
        setSelectedLeads(filteredLeads.map(l => l.id));
    }
  };

  const handleBulkActionClick = (type: 'STATUS' | 'ASSIGNEE') => {
      setBulkActionType(type);
      setBulkValue(''); // Reset value
      setShowBulkModal(true);
  };

  const applyBulkUpdate = async () => {
      if (!bulkValue) return;
      
      setIsSaving(true);
      
      const updatePromises = selectedLeads.map(leadId => {
          const updates: Partial<Lead> = {};
          if (bulkActionType === 'STATUS') {
              updates.action = bulkValue;
          } else if (bulkActionType === 'ASSIGNEE') {
              updates.assignee = bulkValue;
          }
          return DataService.updateLead(leadId, updates);
      });

      await Promise.all(updatePromises);
      await loadLeads(); // Refresh data from service

      setIsSaving(false);
      setShowBulkModal(false);
      setSelectedLeads([]);
  };

  // Helper to parse DD/MM/YYYY to Date object
  const parseDate = (dateStr: string) => {
      if (!dateStr || dateStr === 'dd/mm/yyyy') return null;
      const parts = dateStr.split('/');
      if (parts.length === 3) {
          return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
      }
      return null;
  };

  // --- Filtering Logic ---
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
        lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.contact.includes(searchQuery);
    
    const matchesSource = leadSourceFilter === 'All' || lead.leadSource === leadSourceFilter;
    const matchesCategory = categoryFilter === 'All' || lead.category === categoryFilter;
    const matchesAssignee = assigneeFilter === 'All' || lead.assignee === assigneeFilter;

    // Date Range Filtering
    let matchesDate = true;
    if (startDate || endDate) {
        const leadDate = parseDate(lead.date);
        if (leadDate) {
            if (startDate) {
                const start = new Date(startDate);
                if (leadDate < start) matchesDate = false;
            }
            if (endDate) {
                const end = new Date(endDate);
                // Set end date to end of day
                end.setHours(23, 59, 59, 999); 
                if (leadDate > end) matchesDate = false;
            }
        } else {
            // If lead has no valid date, treat as match or no match depending on requirement. 
            // Here we exclude if filtering by date.
            matchesDate = false;
        }
    }

    return matchesSearch && matchesSource && matchesCategory && matchesAssignee && matchesDate;
  });

  const renderClientDetailPanel = () => {
    if (!selectedLead) return null;
    const { linkedQuotes, linkedOrders } = getLinkedData(selectedLead.company);
    const totalValue = linkedOrders.reduce((sum, o) => sum + o.total, 0) + linkedQuotes.reduce((sum, q) => sum + (q.type === 'INVOICE' ? q.financials.subtotal : 0), 0);

    return (
      <div className="fixed inset-y-0 right-0 w-96 bg-[#1E1E1E] border-l border-woodex-600 shadow-2xl z-30 transform transition-transform duration-300 overflow-y-auto">
        <div className="p-6">
           <div className="flex justify-between items-start mb-6">
              <h3 className="text-xl font-bold text-white">Client Database</h3>
              <button onClick={() => setSelectedLead(null)} className="text-gray-400 hover:text-white"><X size={20}/></button>
           </div>

           {/* Profile Header */}
           <div className="mb-8 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center text-2xl font-bold text-white mb-3 border-4 border-[#1E1E1E] shadow-lg">
                 {selectedLead.name.substring(0, 2)}
              </div>
              <h4 className="text-xl font-bold text-white">{selectedLead.name}</h4>
              <p className="text-sm text-[#78be20] font-medium">{selectedLead.company}</p>
              <div className="flex gap-2 mt-3">
                 <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${selectedLead.leadSource === 'Client' ? 'bg-blue-500/20 text-blue-400' : 'bg-[#78be20]/20 text-[#78be20]'}`}>
                    {selectedLead.leadSource}
                 </span>
                 <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-700 text-gray-300">
                    {selectedLead.category}
                 </span>
              </div>
           </div>

           {/* Quick Edit Status (Client Tracking Feature) */}
           <div className="mb-6 p-4 bg-[#252525] rounded-xl border border-woodex-600">
              <div className="text-xs text-gray-500 uppercase font-bold mb-2">Quick Update</div>
              <div className="grid grid-cols-2 gap-3">
                 <select 
                    value={selectedLead.action}
                    onChange={async (e) => {
                        const newAction = e.target.value;
                        await DataService.updateLead(selectedLead.id, { action: newAction });
                        setSelectedLead({...selectedLead, action: newAction});
                        loadLeads();
                    }}
                    className="bg-[#121212] text-white text-xs rounded px-2 py-1.5 border border-woodex-600 outline-none"
                 >
                    <option value="Call">Call</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Won">Won</option>
                    <option value="Hold">Hold</option>
                 </select>
                 <select 
                    value={selectedLead.assignee}
                    onChange={async (e) => {
                        const newAssignee = e.target.value;
                        await DataService.updateLead(selectedLead.id, { assignee: newAssignee });
                        setSelectedLead({...selectedLead, assignee: newAssignee});
                        loadLeads();
                    }}
                    className="bg-[#121212] text-white text-xs rounded px-2 py-1.5 border border-woodex-600 outline-none"
                 >
                    <option value="Unassigned">Unassigned</option>
                    <option value="Nabeel">Nabeel</option>
                    <option value="Abdullah">Abdullah</option>
                    <option value="Imtiaz">Imtiaz</option>
                 </select>
              </div>
           </div>

           {/* Stats Row */}
           <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-[#252525] p-3 rounded-lg text-center border border-woodex-600">
                 <div className="text-xs text-gray-500 uppercase">Total Value</div>
                 <div className="text-lg font-bold text-white">Rs {(totalValue / 1000).toFixed(1)}k</div>
              </div>
              <div className="bg-[#252525] p-3 rounded-lg text-center border border-woodex-600">
                 <div className="text-xs text-gray-500 uppercase">Current Stage</div>
                 <div className="text-lg font-bold text-blue-400">{selectedLead.action}</div>
              </div>
           </div>

           {/* Contact Info */}
           <div className="space-y-4 mb-8 bg-[#252525]/50 p-4 rounded-xl border border-woodex-600">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                 <Phone size={16} className="text-gray-500" /> 
                 <span className="font-mono">{selectedLead.contact}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                 <Building size={16} className="text-gray-500" /> 
                 <span>{selectedLead.designation || 'N/A'}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                 <MapPin size={16} className="text-gray-500" /> 
                 <span className="truncate">{selectedLead.location || 'N/A'}</span>
              </div>
           </div>

           {/* Client History (Tracking) */}
           <div className="border-t border-woodex-600 pt-6">
              <h5 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                 <Briefcase size={16} className="text-[#78be20]"/> Interaction History
              </h5>
              
              <div className="space-y-6">
                 {/* Quotations */}
                 <div>
                    <div className="flex items-center justify-between mb-2">
                       <span className="text-xs font-medium text-gray-400">Quotations / Invoices</span>
                       <span className="text-xs bg-gray-700 px-2 rounded-full text-white">{linkedQuotes.length}</span>
                    </div>
                    <div className="space-y-2">
                       {linkedQuotes.length > 0 ? linkedQuotes.map(q => (
                          <div key={q.id} className="bg-[#252525] p-3 rounded-lg border border-woodex-600 text-sm hover:border-gray-500 transition-colors">
                             <div className="flex justify-between items-center mb-1">
                                <span className={`font-mono text-xs ${q.type === 'INVOICE' ? 'text-purple-400' : 'text-teal-400'}`}>{q.id}</span>
                                <span className="text-[10px] text-gray-500">{q.date}</span>
                             </div>
                             <div className="flex justify-between items-center">
                                <span className="text-white font-medium">Rs: {q.financials.subtotal.toLocaleString()}</span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded ${q.status === 'Paid' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{q.status}</span>
                             </div>
                          </div>
                       )) : <p className="text-xs text-gray-500 italic p-2 border border-dashed border-gray-700 rounded">No quotations found.</p>}
                    </div>
                 </div>

                 {/* Orders */}
                 <div>
                    <div className="flex items-center justify-between mb-2">
                       <span className="text-xs font-medium text-gray-400">Orders</span>
                       <span className="text-xs bg-gray-700 px-2 rounded-full text-white">{linkedOrders.length}</span>
                    </div>
                    <div className="space-y-2">
                       {linkedOrders.length > 0 ? linkedOrders.map(o => (
                          <div key={o.id} className="bg-[#252525] p-3 rounded-lg border border-woodex-600 text-sm hover:border-gray-500 transition-colors">
                             <div className="flex justify-between items-center mb-1">
                                <span className="font-mono text-xs text-blue-400">{o.id}</span>
                                <span className="text-[10px] text-gray-500">{o.date}</span>
                             </div>
                             <div className="flex justify-between items-center">
                                <span className="text-white font-medium">Rs {o.total.toLocaleString()}</span>
                                <span className="text-[10px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded">{o.status}</span>
                             </div>
                          </div>
                       )) : <p className="text-xs text-gray-500 italic p-2 border border-dashed border-gray-700 rounded">No orders found.</p>}
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    );
  };

  const renderKanbanBoard = () => {
    const statuses = ['New Lead', 'Meeting', 'Won', 'Hold', 'Not Responding'];
    
    return (
      <div className="flex-1 overflow-x-auto overflow-y-hidden bg-[#1E1E1E] border border-woodex-600 rounded-xl p-4">
        <div className="flex gap-4 h-full min-w-max">
          {statuses.map(status => {
            const statusLeads = filteredLeads.filter(l => 
                status === 'New Lead' ? l.leadSource === 'New Lead' : l.action === status
            );
            
            return (
              <div key={status} className="w-80 flex flex-col h-full">
                <div className="p-3 mb-2 bg-[#252525] rounded-lg flex justify-between items-center border border-woodex-600">
                  <span className="font-bold text-white text-sm uppercase">{status}</span>
                  <span className="bg-gray-700 text-xs px-2 py-0.5 rounded-full text-white">{statusLeads.length}</span>
                </div>
                <div className="space-y-2 overflow-y-auto custom-scrollbar flex-1 pr-2">
                  {statusLeads.map(lead => (
                    <div 
                        key={lead.id} 
                        onClick={() => setSelectedLead(lead)}
                        className="bg-[#121212] p-3 rounded-lg border border-woodex-600 hover:border-[#78be20] cursor-pointer group shadow-sm transition-all"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-white text-sm truncate">{lead.company}</span>
                        {lead.priority === 'High' && <span className="w-2 h-2 rounded-full bg-red-500"></span>}
                      </div>
                      <div className="text-xs text-gray-400 mb-2">{lead.name}</div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] bg-blue-900/30 text-blue-300 px-1.5 py-0.5 rounded">{lead.assignee}</span>
                        <span className="text-[10px] text-[#78be20] font-mono">{lead.value !== '0' ? lead.value : ''}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderAddLeadModal = () => {
    if (!showAddModal) return null;
    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-[#1E1E1E] border border-woodex-600 rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="p-6 border-b border-woodex-600 flex justify-between items-center bg-[#252525]">
                    <h3 className="text-xl font-bold text-white">Add New Lead</h3>
                    <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white"><X size={24}/></button>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto custom-scrollbar">
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400">Company Name</label>
                        <input type="text" value={newLead.company} onChange={e => setNewLead({...newLead, company: e.target.value})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white focus:border-[#78be20] outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400">Contact Person</label>
                        <input type="text" value={newLead.name} onChange={e => setNewLead({...newLead, name: e.target.value})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white focus:border-[#78be20] outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400">Phone Number</label>
                        <input type="text" value={newLead.contact} onChange={e => setNewLead({...newLead, contact: e.target.value})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white focus:border-[#78be20] outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400">Designation</label>
                        <input type="text" value={newLead.designation} onChange={e => setNewLead({...newLead, designation: e.target.value})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white focus:border-[#78be20] outline-none" />
                    </div>
                    <div className="space-y-1 md:col-span-2">
                        <label className="text-xs text-gray-400">Location</label>
                        <input type="text" value={newLead.location} onChange={e => setNewLead({...newLead, location: e.target.value})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white focus:border-[#78be20] outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400">Source</label>
                        <select value={newLead.leadSource} onChange={e => setNewLead({...newLead, leadSource: e.target.value})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white">
                            <option value="New Lead">New Lead</option>
                            <option value="Client">Client</option>
                            <option value="Referral">Referral</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400">Category</label>
                        <select value={newLead.category} onChange={e => setNewLead({...newLead, category: e.target.value})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white">
                            <option value="Furniture">Furniture</option>
                            <option value="Project">Project</option>
                            <option value="Interior">Interior</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400">Assign To</label>
                        <select value={newLead.assignee} onChange={e => setNewLead({...newLead, assignee: e.target.value})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white">
                            <option value="Unassigned">Unassigned</option>
                            <option value="Nabeel">Nabeel</option>
                            <option value="Abdullah">Abdullah</option>
                            <option value="Imtiaz">Imtiaz</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400">Initial Status</label>
                        <select value={newLead.action} onChange={e => setNewLead({...newLead, action: e.target.value})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white">
                            <option value="Call">Call</option>
                            <option value="Meeting">Meeting</option>
                            <option value="Visit">Visit</option>
                        </select>
                    </div>
                    <div className="space-y-1 md:col-span-2">
                        <label className="text-xs text-gray-400">Notes</label>
                        <textarea value={newLead.notes} onChange={e => setNewLead({...newLead, notes: e.target.value})} rows={2} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white focus:border-[#78be20] outline-none resize-none" />
                    </div>
                </div>
                <div className="p-6 border-t border-woodex-600 flex justify-end gap-3 bg-[#1E1E1E]">
                    <button onClick={() => setShowAddModal(false)} className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors">Cancel</button>
                    <button 
                        onClick={handleSaveLead}
                        disabled={isSaving || !newLead.company}
                        className="px-6 py-2 bg-[#78be20] hover:bg-[#68a61b] text-white rounded-lg text-sm font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                        Save Lead
                    </button>
                </div>
            </div>
        </div>
    );
  };

  const renderBulkActionModal = () => {
      if (!showBulkModal) return null;
      return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-[#1E1E1E] border border-woodex-600 rounded-xl w-full max-w-sm overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="p-4 border-b border-woodex-600 bg-[#252525]">
                    <h3 className="text-lg font-bold text-white">Bulk Update</h3>
                    <p className="text-xs text-gray-400">Updating {selectedLeads.length} leads</p>
                </div>
                <div className="p-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">Select New {bulkActionType === 'STATUS' ? 'Status' : 'Agent'}</label>
                        {bulkActionType === 'STATUS' ? (
                            <select 
                                value={bulkValue}
                                onChange={(e) => setBulkValue(e.target.value)}
                                className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white"
                            >
                                <option value="">Select Status...</option>
                                <option value="Call">Call</option>
                                <option value="Meeting">Meeting</option>
                                <option value="Won">Won</option>
                                <option value="Hold">Hold</option>
                                <option value="Not Responding">Not Responding</option>
                            </select>
                        ) : (
                            <select 
                                value={bulkValue}
                                onChange={(e) => setBulkValue(e.target.value)}
                                className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white"
                            >
                                <option value="">Select Agent...</option>
                                <option value="Nabeel">Nabeel</option>
                                <option value="Abdullah">Abdullah</option>
                                <option value="Imtiaz">Imtiaz</option>
                            </select>
                        )}
                    </div>
                </div>
                <div className="p-4 border-t border-woodex-600 flex justify-end gap-2 bg-[#1E1E1E]">
                    <button onClick={() => setShowBulkModal(false)} className="px-3 py-1.5 text-sm text-gray-400 hover:text-white">Cancel</button>
                    <button 
                        onClick={applyBulkUpdate} 
                        disabled={isSaving}
                        className="px-4 py-1.5 bg-[#78be20] hover:bg-[#68a61b] text-white rounded text-sm font-bold flex items-center gap-2"
                    >
                        {isSaving && <Loader2 size={12} className="animate-spin" />}
                        Update
                    </button>
                </div>
            </div>
        </div>
      );
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-row relative overflow-hidden">
      {/* Overlay for Detail Panel */}
      {selectedLead && (
         <div className="fixed inset-0 bg-black/50 z-20" onClick={() => setSelectedLead(null)}></div>
      )}
      
      {renderAddLeadModal()}
      {renderBulkActionModal()}
      {renderClientDetailPanel()}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col space-y-4 pr-4 min-w-0 h-full">
        <div className="flex flex-col gap-4 flex-shrink-0">
            <div className="flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-white">Lead Generation</h2>
                <p className="text-gray-400 text-sm mt-1">Manage pipeline and track client database.</p>
            </div>
            <div className="flex gap-2">
                {/* View Toggles */}
                <div className="bg-[#1E1E1E] p-1 rounded-lg border border-woodex-600 flex">
                    <button onClick={() => setViewMode('SPREADSHEET')} className={`p-2 rounded ${viewMode === 'SPREADSHEET' ? 'bg-[#252525] text-white' : 'text-gray-500 hover:text-white'}`}><List size={18}/></button>
                    <button onClick={() => setViewMode('KANBAN')} className={`p-2 rounded ${viewMode === 'KANBAN' ? 'bg-[#252525] text-white' : 'text-gray-500 hover:text-white'}`}><LayoutGrid size={18}/></button>
                </div>
                <button 
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#78be20] hover:bg-[#68a61b] rounded-lg text-sm text-white font-medium transition-colors shadow-lg shadow-[#78be20]/20"
                >
                    <Plus size={16} /> Add Lead
                </button>
            </div>
            </div>

            {/* Custom Stats Bar */}
            <div className="grid grid-cols-4 gap-0.5 rounded-xl overflow-hidden text-center text-white text-sm font-bold uppercase tracking-wider">
                <div className="bg-[#4a5568] py-3 flex justify-between px-6 items-center">
                    <span>New Lead</span>
                    <span className="text-xl">{leads.filter(l => l.leadSource === 'New Lead').length}</span>
                </div>
                <div className="bg-[#4a5568] py-3 flex justify-between px-6 items-center">
                    <span>Done</span>
                    <span className="text-xl">{leads.filter(l => l.quotationStatus === 'Done').length}</span>
                </div>
                <div className="bg-[#4a5568] py-3 flex justify-between px-6 items-center">
                    <span>Won</span>
                    <span className="text-xl">{leads.filter(l => l.action === 'Won').length}</span>
                </div>
                <div className="bg-[#4a5568] py-3 flex justify-between px-6 items-center">
                    <span>Total</span>
                    <span className="text-xl">{leads.length}</span>
                </div>
                
                {/* Second Row */}
                <div className="bg-[#2c7a7b] py-3 flex justify-between px-6 items-center">
                    <span>Client</span>
                    <span className="text-xl">{leads.filter(l => l.leadSource === 'Client').length}</span>
                </div>
                <div className="bg-[#2c7a7b] py-3 flex justify-between px-6 items-center">
                    <span>Proposal</span>
                    <span className="text-xl">{leads.filter(l => l.quotationStatus.includes('Proposal')).length}</span>
                </div>
                <div className="bg-[#2c7a7b] py-3 flex justify-between px-6 items-center">
                    <span>Meeting</span>
                    <span className="text-xl">{leads.filter(l => l.action === 'Meeting').length}</span>
                </div>
                <div className="bg-[#2c7a7b] py-3 flex justify-between px-6 items-center">
                    <span>Hold</span>
                    <span className="text-xl">{leads.filter(l => l.action === 'Hold').length}</span>
                </div>
            </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 bg-[#1E1E1E] p-2 rounded-lg border border-woodex-600 items-center flex-shrink-0 flex-wrap">
            {selectedLeads.length > 0 ? (
                <div className="flex items-center gap-3 w-full animate-in fade-in slide-in-from-top-1">
                    <span className="text-sm font-bold text-white bg-blue-600 px-3 py-1 rounded">{selectedLeads.length} Selected</span>
                    <div className="h-6 w-[1px] bg-gray-700"></div>
                    <button onClick={() => handleBulkActionClick('STATUS')} className="text-sm text-gray-300 hover:text-white flex items-center gap-1"><CheckSquare size={14}/> Change Status</button>
                    <button onClick={() => handleBulkActionClick('ASSIGNEE')} className="text-sm text-gray-300 hover:text-white flex items-center gap-1"><Users size={14}/> Assign Agent</button>
                    <div className="flex-1"></div>
                    <button onClick={() => setSelectedLeads([])} className="text-sm text-red-400 hover:text-red-300">Cancel</button>
                </div>
            ) : (
                <>
                    {/* Filter Inputs */}
                    <div className="flex items-center gap-2 bg-[#252525] border border-gray-700 rounded px-2 py-1.5">
                       <Calendar size={14} className="text-gray-400" />
                       <input 
                          type="date" 
                          value={startDate} 
                          onChange={(e) => setStartDate(e.target.value)}
                          className="bg-transparent text-xs text-white outline-none w-24"
                          placeholder="Start Date"
                       />
                       <span className="text-gray-500">-</span>
                       <input 
                          type="date" 
                          value={endDate} 
                          onChange={(e) => setEndDate(e.target.value)}
                          className="bg-transparent text-xs text-white outline-none w-24"
                          placeholder="End Date"
                       />
                    </div>

                    <div className="h-6 w-[1px] bg-gray-700 mx-2"></div>
                    
                    <select value={leadSourceFilter} onChange={(e) => setLeadSourceFilter(e.target.value)} className="bg-[#252525] border border-gray-700 rounded px-3 py-1.5 text-sm text-white focus:border-[#78be20] outline-none">
                        <option value="All">All Sources</option>
                        <option value="New Lead">New Lead</option>
                        <option value="Client">Client</option>
                    </select>

                    <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="bg-[#252525] border border-gray-700 rounded px-3 py-1.5 text-sm text-white focus:border-[#78be20] outline-none">
                        <option value="All">All Categories</option>
                        <option value="Furniture">Furniture</option>
                        <option value="Project">Project</option>
                        <option value="Interior">Interior</option>
                    </select>

                    <select value={assigneeFilter} onChange={(e) => setAssigneeFilter(e.target.value)} className="bg-[#252525] border border-gray-700 rounded px-3 py-1.5 text-sm text-white focus:border-[#78be20] outline-none">
                        <option value="All">All Agents</option>
                        <option value="Nabeel">Nabeel</option>
                        <option value="Abdullah">Abdullah</option>
                        <option value="Imtiaz">Imtiaz</option>
                    </select>

                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                        <input 
                            type="text" 
                            placeholder="Search..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-[#252525] border border-gray-700 rounded pl-9 pr-3 py-1.5 text-sm text-white w-48 focus:border-[#78be20] outline-none" 
                        />
                    </div>
                </>
            )}
        </div>

        {/* View Content */}
        {viewMode === 'SPREADSHEET' ? (
            <div className="flex-1 bg-[#1E1E1E] border border-woodex-600 rounded-xl overflow-hidden flex flex-col min-h-0">
                <div className="overflow-auto custom-scrollbar flex-1 relative">
                <table className="w-full text-left text-xs text-gray-300 whitespace-nowrap">
                    <thead className="bg-[#2c7a7b] text-white font-semibold uppercase sticky top-0 z-10 shadow-md">
                    <tr>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 w-8 text-center bg-[#2c7a7b]">
                            <button onClick={toggleSelectAll}>
                                {selectedLeads.length === filteredLeads.length && filteredLeads.length > 0 ? <CheckSquare size={14}/> : <Square size={14}/>}
                            </button>
                        </th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 w-12 text-center bg-[#2c7a7b]">Sr</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 w-24 bg-[#2c7a7b]">Date</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Company</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Name</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Contact</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Designation</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Location</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Lead Source</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Category</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Assignee</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Quotation</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Last Contact</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Action</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Meeting Date</th>
                        <th className="px-3 py-3 border-r border-[#38b2ac]/50 bg-[#2c7a7b]">Notes</th>
                        <th className="px-3 py-3 text-center bg-[#2c7a7b]">Actions</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-woodex-600 bg-[#1E1E1E]">
                    {filteredLeads.map((lead) => (
                        <tr 
                        key={lead.id} 
                        className={`hover:bg-[#252525] transition-colors ${selectedLead?.id === lead.id ? 'bg-[#252525] border-l-2 border-l-[#78be20]' : ''} ${selectedLeads.includes(lead.id) ? 'bg-blue-900/20' : ''}`}
                        >
                        <td className="px-3 py-2 text-center border-r border-woodex-600">
                            <button onClick={() => toggleSelectLead(lead.id)}>
                                {selectedLeads.includes(lead.id) ? <CheckSquare size={14} className="text-blue-400"/> : <Square size={14} className="text-gray-600"/>}
                            </button>
                        </td>
                        <td className="px-3 py-2 text-center border-r border-woodex-600 font-mono text-gray-500">{lead.srNo}</td>
                        <td className="px-3 py-2 border-r border-woodex-600">{lead.date}</td>
                        <td className="px-3 py-2 border-r border-woodex-600 font-bold text-white hover:text-[#78be20] hover:underline cursor-pointer" onClick={() => setSelectedLead(lead)}>{lead.company}</td>
                        <td className="px-3 py-2 border-r border-woodex-600">{lead.name}</td>
                        <td className="px-3 py-2 border-r border-woodex-600 font-mono">{lead.contact}</td>
                        <td className="px-3 py-2 border-r border-woodex-600 text-gray-400 italic">{lead.designation}</td>
                        <td className="px-3 py-2 border-r border-woodex-600 truncate max-w-[150px]" title={lead.location}>{lead.location}</td>
                        <td className="px-3 py-2 border-r border-woodex-600">
                            <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                                lead.leadSource === 'New Lead' ? 'bg-[#78be20] text-black' : 'bg-blue-200 text-blue-900'
                            }`}>
                                {lead.leadSource || '-'}
                            </span>
                        </td>
                        <td className="px-3 py-2 border-r border-woodex-600">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                lead.category === 'Furniture' ? 'bg-blue-900 text-white' : 
                                lead.category === 'Project' ? 'bg-purple-900 text-white' : 
                                lead.category === 'Interior' ? 'bg-yellow-900 text-white' : 'text-gray-500'
                            }`}>
                                {lead.category}
                            </span>
                        </td>
                        <td className="px-3 py-2 border-r border-woodex-600 bg-blue-500/5 text-blue-300">{lead.assignee}</td>
                        <td className="px-3 py-2 border-r border-woodex-600">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                lead.quotationStatus === 'Done' ? 'bg-green-900/50 text-green-400' : 'bg-orange-900/50 text-orange-400'
                            }`}>
                                {lead.quotationStatus}
                            </span>
                        </td>
                        <td className="px-3 py-2 border-r border-woodex-600 text-gray-500">{lead.lastContact || '-'}</td>
                        <td className="px-3 py-2 border-r border-woodex-600">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                lead.action === 'Won' ? 'bg-teal-500/20 text-teal-400' : 
                                lead.action === 'Meeting' ? 'bg-green-500/20 text-green-400' : 
                                lead.action === 'Not Respoding' ? 'bg-red-500/20 text-red-400' : 
                                'bg-gray-700 text-gray-400'
                            }`}>
                                {lead.action}
                            </span>
                        </td>
                        <td className="px-3 py-2 border-r border-woodex-600">{lead.meetingDate}</td>
                        <td className="px-3 py-2 border-r border-woodex-600 italic text-gray-400 truncate max-w-[200px]" title={lead.notes}>{lead.notes}</td>
                        <td className="px-3 py-2 text-center flex justify-center gap-2">
                            <button className="p-1 hover:bg-blue-500/20 text-blue-400 rounded" title="Call"><Phone size={14}/></button>
                            <button className="p-1 hover:bg-green-500/20 text-green-400 rounded" title="WhatsApp"><MessageCircle size={14}/></button>
                            <button className="p-1 hover:bg-gray-700 text-gray-400 rounded" title="More"><MoreVertical size={14}/></button>
                        </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                </div>
                <div className="p-2 border-t border-woodex-600 bg-[#252525] text-xs text-gray-500 flex justify-between flex-shrink-0">
                    <span>Showing {filteredLeads.length} records</span>
                    <div className="flex gap-2">
                        <span>Total Count: {leads.length}</span>
                    </div>
                </div>
            </div>
        ) : (
            renderKanbanBoard()
        )}
      </div>

      {/* Meeting Panel (Hidden on smaller screens if detail panel is open) */}
      <div className="w-72 bg-[#1E1E1E] border-l border-woodex-600 flex flex-col hidden xl:flex flex-shrink-0">
        <div className="p-4 border-b border-woodex-600 bg-[#252525] flex justify-between items-center">
           <h3 className="font-semibold text-white flex items-center gap-2"><Calendar size={16}/> Upcoming Meetings</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
           {leads.filter(l => l.action === 'Meeting' && l.meetingDate).map(lead => (
              <div key={lead.id} className="bg-[#252525] p-3 rounded-lg border border-woodex-600 hover:border-[#78be20] transition-colors cursor-pointer" onClick={() => setSelectedLead(lead)}>
                 <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold text-white truncate w-24">{lead.company}</span>
                    <span className="text-[10px] bg-blue-900 text-blue-200 px-1.5 rounded">{lead.assignee}</span>
                 </div>
                 <div className="flex items-center gap-2 text-xs text-green-400 mb-1">
                    <Clock size={12} /> {lead.meetingDate}
                 </div>
                 <p className="text-[10px] text-gray-500 italic truncate">{lead.notes}</p>
              </div>
           ))}
        </div>
     </div>
    </div>
  );
};

export default LeadGeneration;
