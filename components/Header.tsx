
import React, { useState } from 'react';
import { Search, Bell, ChevronDown, AlertCircle, Calendar, FileWarning, Check } from 'lucide-react';
import { MOCK_LEADS, MOCK_EQUOTATIONS, MOCK_PROJECTS } from '../constants';
import { useNavigate } from 'react-router-dom';

const Header: React.FC<{ title: string }> = ({ title }) => {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  // Calculate Alerts Logic
  const upcomingMeetings = MOCK_LEADS.filter(l => l.action === 'Meeting').length;
  const overdueInvoices = MOCK_EQUOTATIONS.filter(q => q.type === 'INVOICE' && (q.financials.balance || 0) > 0 && q.status !== 'Paid').length;
  const atRiskProjects = MOCK_PROJECTS.filter(p => p.health === 'At Risk' || p.health === 'Delayed').length;
  
  const totalAlerts = upcomingMeetings + overdueInvoices + atRiskProjects;

  const handleNotificationClick = (path: string) => {
    navigate(path);
    setShowNotifications(false);
  };

  return (
    <header className="h-16 bg-[#121212]/80 backdrop-blur-md border-b border-woodex-600 flex items-center justify-between px-8 sticky top-0 z-10">
      <h1 className="text-lg font-semibold text-white">{title}</h1>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-[#1E1E1E] border border-woodex-600 rounded-full pl-10 pr-4 py-1.5 text-sm text-gray-300 focus:outline-none focus:border-[#78be20] w-64 placeholder-gray-600 transition-colors"
          />
        </div>

        <div className="flex items-center gap-4 relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative p-2 rounded-full transition-colors ${showNotifications ? 'bg-[#252525] text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <Bell size={20} />
            {totalAlerts > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center border border-[#121212]">
                {totalAlerts}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute top-12 right-0 w-80 bg-[#1E1E1E] border border-woodex-600 rounded-xl shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 overflow-hidden">
               <div className="p-3 border-b border-woodex-600 flex justify-between items-center bg-[#252525]">
                 <span className="font-semibold text-white text-sm">Notifications</span>
                 <button className="text-[10px] text-[#78be20] hover:underline flex items-center gap-1">
                    <Check size={10} /> Mark all read
                 </button>
               </div>
               <div className="max-h-[300px] overflow-y-auto">
                  {overdueInvoices > 0 && (
                    <div 
                      onClick={() => handleNotificationClick('/invoices')}
                      className="flex items-start gap-3 p-4 hover:bg-[#252525] transition-colors cursor-pointer border-b border-woodex-600/50"
                    >
                       <div className="p-2 bg-red-500/10 text-red-500 rounded-full mt-1 shrink-0"><FileWarning size={16} /></div>
                       <div>
                          <div className="text-sm font-medium text-white">{overdueInvoices} Overdue Invoices</div>
                          <div className="text-xs text-gray-400 mt-1">Total outstanding balance requires attention.</div>
                       </div>
                    </div>
                  )}
                  {upcomingMeetings > 0 && (
                    <div 
                      onClick={() => handleNotificationClick('/leads')}
                      className="flex items-start gap-3 p-4 hover:bg-[#252525] transition-colors cursor-pointer border-b border-woodex-600/50"
                    >
                       <div className="p-2 bg-[#78be20]/10 text-[#78be20] rounded-full mt-1 shrink-0"><Calendar size={16} /></div>
                       <div>
                          <div className="text-sm font-medium text-white">{upcomingMeetings} Scheduled Meetings</div>
                          <div className="text-xs text-gray-400 mt-1">Upcoming client meetings from Lead Generation.</div>
                       </div>
                    </div>
                  )}
                  {atRiskProjects > 0 && (
                    <div 
                      onClick={() => handleNotificationClick('/')}
                      className="flex items-start gap-3 p-4 hover:bg-[#252525] transition-colors cursor-pointer border-b border-woodex-600/50"
                    >
                       <div className="p-2 bg-yellow-500/10 text-yellow-500 rounded-full mt-1 shrink-0"><AlertCircle size={16} /></div>
                       <div>
                          <div className="text-sm font-medium text-white">{atRiskProjects} Projects At Risk</div>
                          <div className="text-xs text-gray-400 mt-1">Projects flagged as 'At Risk' or 'Delayed'.</div>
                       </div>
                    </div>
                  )}
                  {totalAlerts === 0 && (
                    <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                        <Bell size={24} className="mb-2 opacity-20" />
                        <p className="text-sm">All caught up!</p>
                    </div>
                  )}
               </div>
               <div className="p-2 bg-[#252525] text-center border-t border-woodex-600">
                  <button className="text-xs text-gray-400 hover:text-white transition-colors">View All Activity</button>
               </div>
            </div>
          )}
          
          <div className="h-8 w-[1px] bg-woodex-600"></div>

          <div className="flex items-center gap-3 cursor-pointer hover:bg-[#1E1E1E] p-1.5 rounded-lg transition-colors" onClick={() => navigate('/settings')}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#78be20] to-green-700 flex items-center justify-center text-xs font-bold text-white ring-2 ring-[#121212]">
              AD
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-sm font-medium text-white leading-none">Admin User</div>
              <div className="text-xs text-gray-500 mt-1">Woodex Retail</div>
            </div>
            <ChevronDown size={14} className="text-gray-500" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
