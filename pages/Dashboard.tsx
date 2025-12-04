
import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  Briefcase, 
  Activity,
  MoreHorizontal,
  Target,
  Calendar,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Plus,
  FileText,
  ShoppingCart,
  Users,
  ArrowRight,
  Bell,
  Truck,
  ReceiptText,
  MessageSquare
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Line,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { DataService } from '../services/dataService';
import { Project, Order, Lead } from '../types';
import { useNavigate } from 'react-router-dom';
import { MOCK_ORDERS, MOCK_LEADS, MOCK_EQUOTATIONS, MOCK_DELIVERIES, CHART_DATA } from '../constants';

const MetricCard: React.FC<{ title: string; value: string; subtext: string; isPositive: boolean; icon: any; isLoading: boolean }> = ({ title, value, subtext, isPositive, icon: Icon, isLoading }) => (
  <div className="bg-[#1E1E1E] p-6 rounded-xl border border-woodex-600 hover:border-[#78be20] transition-all duration-200 group">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2.5 bg-[#252525] rounded-lg text-[#78be20] group-hover:bg-[#78be20] group-hover:text-black transition-colors">
        <Icon size={20} />
      </div>
      <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${isPositive ? 'text-green-400 bg-green-400/10' : 'text-yellow-400 bg-yellow-400/10'}`}>
        {subtext}
      </div>
    </div>
    <div className="text-gray-400 text-sm font-medium mb-1">{title}</div>
    <div className="text-2xl font-bold text-white">
      {isLoading ? <div className="h-8 w-24 bg-[#252525] rounded animate-pulse"></div> : value}
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [metrics, setMetrics] = useState<any>({ revenue: '...', activeProjects: 0 });
  
  // Chart State
  const [chartData, setChartData] = useState<any[]>(CHART_DATA);
  const [dateRange, setDateRange] = useState<'1M' | '3M' | '6M' | '1Y'>('6M');

  // Real-time Data Filtered Lists
  const overdueInvoices = MOCK_EQUOTATIONS.filter(q => q.type === 'INVOICE' && (q.financials.balance || 0) > 0);
  const upcomingMeetings = MOCK_LEADS.filter(l => l.action === 'Meeting');
  const activeDeliveries = MOCK_DELIVERIES.filter(d => d.status === 'In Transit' || d.status === 'Scheduled');
  const quotations = MOCK_EQUOTATIONS.filter(q => q.type === 'QUOTATION');

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [projData, metricData] = await Promise.all([
          DataService.getProjects(),
          DataService.getDashboardMetrics()
        ]);

        setProjects(projData);
        setMetrics(metricData);
        
        // Calculate Real-time Revenue Data from Invoices
        calculateRevenueFromInvoices();

      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [dateRange]);

  const calculateRevenueFromInvoices = () => {
      // Group invoices by Month
      const monthlyRevenue: Record<string, number> = {};
      const invoices = MOCK_EQUOTATIONS.filter(q => q.type === 'INVOICE');
      
      invoices.forEach(inv => {
          const dateStr = inv.date; // DD/MM/YYYY
          if(dateStr && dateStr.includes('/')) {
              const [day, month, year] = dateStr.split('/');
              // Simple grouping by Month Name for this year context
              const dateObj = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
              const monthName = dateObj.toLocaleString('default', { month: 'short' });
              
              monthlyRevenue[monthName] = (monthlyRevenue[monthName] || 0) + inv.financials.subtotal;
          }
      });

      // Transform for Recharts
      const dynamicChartData = Object.keys(monthlyRevenue).map(month => ({
          name: month,
          revenue: Number((monthlyRevenue[month] / 1000000).toFixed(2)), // Convert to Millions
          target: Number(((monthlyRevenue[month] * 1.2) / 1000000).toFixed(2)) // Mock target +20%
      }));

      // If we have real data, use it, otherwise keep default for demo visualization if empty
      if (dynamicChartData.length > 0) {
          // Sort roughly (Jan, Feb...) - Simplified for demo
          setChartData(dynamicChartData); 
      }
  };

  return (
    <div className="space-y-6">
      
      {/* Quick Actions Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            <button onClick={() => navigate('/quotations')} className="flex items-center gap-2 px-4 py-3 bg-[#252525] hover:bg-[#333] border border-woodex-600 hover:border-[#78be20] rounded-xl text-sm font-medium text-white transition-all whitespace-nowrap">
            <FileText size={16} className="text-[#78be20]" /> Create Quotation
            </button>
            <button onClick={() => navigate('/leads')} className="flex items-center gap-2 px-4 py-3 bg-[#252525] hover:bg-[#333] border border-woodex-600 hover:border-[#78be20] rounded-xl text-sm font-medium text-white transition-all whitespace-nowrap">
            <Users size={16} className="text-blue-400" /> Add New Lead
            </button>
            <button onClick={() => navigate('/orders')} className="flex items-center gap-2 px-4 py-3 bg-[#252525] hover:bg-[#333] border border-woodex-600 hover:border-[#78be20] rounded-xl text-sm font-medium text-white transition-all whitespace-nowrap">
            <ShoppingCart size={16} className="text-purple-400" /> Showroom Order
            </button>
        </div>
        
        {overdueInvoices.length > 0 && (
            <>
                <div className="hidden md:block h-full w-[1px] bg-woodex-600 mx-2"></div>
                <div 
                    onClick={() => navigate('/invoices')}
                    className="flex-1 flex items-center gap-2 px-4 py-3 bg-red-900/10 border border-red-900/30 hover:bg-red-900/20 rounded-xl text-sm text-red-400 cursor-pointer transition-colors"
                >
                    <AlertTriangle size={16} /> 
                    <span className="font-medium">System Alert:</span> {overdueInvoices.length} Invoices Overdue ({overdueInvoices.length > 2 ? '>30 Days' : 'Action Required'})
                </div>
            </>
        )}
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Proj. Monthly Revenue" 
          value={metrics.revenue} 
          subtext="Target: PKR 7.2M" 
          isPositive={true} 
          icon={TrendingUp}
          isLoading={isLoading}
        />
        <MetricCard 
          title="Active Projects" 
          value={metrics.activeProjects} 
          subtext="Capacity: 8" 
          isPositive={false} 
          icon={Briefcase} 
          isLoading={isLoading}
        />
        <MetricCard 
          title="Avg Project Value" 
          value={metrics.avgProjectValue} 
          subtext="+13% vs Baseline" 
          isPositive={true} 
          icon={Target} 
          isLoading={isLoading}
        />
        <MetricCard 
          title="Net Profit Margin" 
          value={metrics.netProfit} 
          subtext="Target: 42%" 
          isPositive={true} 
          icon={Activity} 
          isLoading={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-[#1E1E1E] p-6 rounded-xl border border-woodex-600">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Revenue Projection</h3>
              <p className="text-xs text-gray-500">Actual vs Target Growth (PKR Millions)</p>
            </div>
            <div className="flex bg-[#252525] p-1 rounded-lg">
              {['1M', '3M', '6M', '1Y'].map((range) => (
                <button
                  key={range}
                  onClick={() => setDateRange(range as any)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    dateRange === range 
                    ? 'bg-[#78be20] text-black shadow-sm' 
                    : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#78be20" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#78be20" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#666" tick={{fontSize: 12}} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" tick={{fontSize: 12}} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}M`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E1E1E', borderColor: '#333', borderRadius: '8px', color: '#fff' }} 
                  itemStyle={{ color: '#ccc' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#78be20" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" name="Actual Revenue" />
                <Line type="monotone" dataKey="target" stroke="#3B82F6" strokeWidth={2} dot={{r: 4}} name="Target" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quotation Tracking Summary */}
        <div className="bg-[#1E1E1E] p-6 rounded-xl border border-woodex-600 flex flex-col">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
             <FileText size={18} className="text-[#78be20]" /> Quotation Pipeline
          </h3>
          <div className="flex-1 flex flex-col justify-center space-y-6">
             <div className="flex justify-between items-center p-3 bg-[#252525] rounded-lg">
                <span className="text-sm text-gray-400">Total Generated</span>
                <span className="text-xl font-bold text-white">{quotations.length}</span>
             </div>
             <div className="space-y-3">
                <div>
                   <div className="flex justify-between text-xs mb-1">
                      <span className="text-green-400">Approved</span>
                      <span>{quotations.filter(q => q.status === 'Approved').length}</span>
                   </div>
                   <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-green-500 h-full rounded-full" style={{ width: '65%' }}></div>
                   </div>
                </div>
                <div>
                   <div className="flex justify-between text-xs mb-1">
                      <span className="text-yellow-400">Pending</span>
                      <span>{quotations.filter(q => q.status === 'Pending').length}</span>
                   </div>
                   <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-yellow-500 h-full rounded-full" style={{ width: '25%' }}></div>
                   </div>
                </div>
                <div>
                   <div className="flex justify-between text-xs mb-1">
                      <span className="text-red-400">Rejected</span>
                      <span>{quotations.filter(q => q.status === 'Rejected').length}</span>
                   </div>
                   <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-red-500 h-full rounded-full" style={{ width: '10%' }}></div>
                   </div>
                </div>
             </div>
             <button onClick={() => navigate('/quotations')} className="w-full py-2 border border-woodex-600 rounded-lg text-xs text-gray-400 hover:text-white hover:bg-[#252525] transition-colors">
                View All Quotations
             </button>
          </div>
        </div>
      </div>

      {/* Operational Tracking Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         
         {/* Due Invoice System */}
         <div className="bg-[#1E1E1E] rounded-xl border border-woodex-600 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-woodex-600 flex justify-between items-center bg-[#252525]">
               <h3 className="font-semibold text-white flex items-center gap-2 text-sm">
                  <ReceiptText size={16} className="text-red-400" /> Due Invoices
               </h3>
               <span className="text-xs bg-red-900/30 text-red-400 px-2 py-0.5 rounded-full">{overdueInvoices.length}</span>
            </div>
            <div className="flex-1 p-0 overflow-y-auto max-h-[250px] custom-scrollbar">
               {overdueInvoices.length > 0 ? overdueInvoices.map(inv => (
                  <div key={inv.id} className="p-3 border-b border-woodex-600 hover:bg-[#252525] transition-colors cursor-pointer" onClick={() => navigate('/invoices')}>
                     <div className="flex justify-between items-start">
                        <span className="text-sm font-medium text-white">{inv.clientName}</span>
                        <span className="text-xs font-mono text-red-400">Rs {inv.financials.balance?.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-between items-center mt-1">
                        <span className="text-[10px] text-gray-500">{inv.id}</span>
                        <span className="text-[10px] text-gray-400">{inv.date}</span>
                     </div>
                  </div>
               )) : (
                  <div className="p-8 text-center text-gray-500 text-sm">No overdue invoices.</div>
               )}
            </div>
         </div>

         {/* Meeting Tracking */}
         <div className="bg-[#1E1E1E] rounded-xl border border-woodex-600 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-woodex-600 flex justify-between items-center bg-[#252525]">
               <h3 className="font-semibold text-white flex items-center gap-2 text-sm">
                  <Calendar size={16} className="text-blue-400" /> Upcoming Meetings
               </h3>
               <span className="text-xs bg-blue-900/30 text-blue-400 px-2 py-0.5 rounded-full">{upcomingMeetings.length}</span>
            </div>
            <div className="flex-1 p-0 overflow-y-auto max-h-[250px] custom-scrollbar">
               {upcomingMeetings.length > 0 ? upcomingMeetings.map(lead => (
                  <div key={lead.id} className="p-3 border-b border-woodex-600 hover:bg-[#252525] transition-colors cursor-pointer" onClick={() => navigate('/leads')}>
                     <div className="flex justify-between items-start">
                        <span className="text-sm font-medium text-white">{lead.company}</span>
                        <span className="text-xs bg-blue-500/10 text-blue-300 px-1.5 py-0.5 rounded">{lead.assignee}</span>
                     </div>
                     <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                        <Clock size={12} /> {lead.meetingDate || 'Scheduled'}
                     </div>
                     <div className="text-[10px] text-gray-500 mt-1 italic truncate">{lead.notes}</div>
                  </div>
               )) : (
                  <div className="p-8 text-center text-gray-500 text-sm">No upcoming meetings.</div>
               )}
            </div>
         </div>

         {/* Delivery Tracking */}
         <div className="bg-[#1E1E1E] rounded-xl border border-woodex-600 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-woodex-600 flex justify-between items-center bg-[#252525]">
               <h3 className="font-semibold text-white flex items-center gap-2 text-sm">
                  <Truck size={16} className="text-[#78be20]" /> Active Deliveries
               </h3>
               <span className="text-xs bg-[#78be20]/20 text-[#78be20] px-2 py-0.5 rounded-full">{activeDeliveries.length}</span>
            </div>
            <div className="flex-1 p-0 overflow-y-auto max-h-[250px] custom-scrollbar">
               {activeDeliveries.length > 0 ? activeDeliveries.map(dlv => (
                  <div key={dlv.id} className="p-3 border-b border-woodex-600 hover:bg-[#252525] transition-colors cursor-pointer" onClick={() => navigate('/deliveries')}>
                     <div className="flex justify-between items-start">
                        <span className="text-sm font-medium text-white">{dlv.customer}</span>
                        <span className="text-xs text-[#78be20] font-mono">{dlv.orderId}</span>
                     </div>
                     <div className="mt-2 relative pt-2">
                        <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                           <div className="h-full bg-[#78be20] w-2/3"></div>
                        </div>
                        <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                           <span>Dispatched</span>
                           <span className="text-white">In Transit</span>
                           <span>Delivered</span>
                        </div>
                     </div>
                  </div>
               )) : (
                  <div className="p-8 text-center text-gray-500 text-sm">No active deliveries.</div>
               )}
            </div>
         </div>

      </div>

      {/* Project Tracker & Alert System */}
      <div className="bg-[#1E1E1E] rounded-xl border border-woodex-600 overflow-hidden">
        <div className="p-6 border-b border-woodex-600 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-white">Project Alert System</h3>
          <button className="text-gray-500 hover:text-white"><MoreHorizontal size={20} /></button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="bg-[#252525] text-xs uppercase font-semibold text-gray-500">
              <tr>
                <th className="px-6 py-3">Project</th>
                <th className="px-6 py-3">Client</th>
                <th className="px-6 py-3">Deadline</th>
                <th className="px-6 py-3">Health Status</th>
                <th className="px-6 py-3">Progress</th>
                <th className="px-6 py-3">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-woodex-600">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-[#252525]/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{project.name}</div>
                    <div className="text-xs text-gray-500">{project.id}</div>
                  </td>
                  <td className="px-6 py-4">{project.client}</td>
                  <td className="px-6 py-4 flex items-center gap-2">
                    <Calendar size={14} /> {project.deadline}
                  </td>
                  <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {project.health === 'At Risk' && <AlertTriangle size={14} className="text-red-500" />}
                        {project.health === 'Delayed' && <Clock size={14} className="text-yellow-500" />}
                        {project.health === 'On Track' && <CheckCircle2 size={14} className="text-[#78be20]" />}
                        
                        <span className={`text-xs font-medium ${
                            project.health === 'At Risk' ? 'text-red-400' :
                            project.health === 'Delayed' ? 'text-yellow-400' : 'text-[#78be20]'
                        }`}>
                            {project.health}
                        </span>
                      </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-24 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${project.progress > 80 ? 'bg-[#78be20]' : 'bg-blue-500'}`} 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <div className="text-[10px] mt-1 text-gray-500">{project.progress}% Complete</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Completed' ? 'bg-[#78be20]/10 text-[#78be20]' : 
                      project.status === 'Active' ? 'bg-blue-500/10 text-blue-400' : 
                      'bg-yellow-500/10 text-yellow-400'
                    }`}>
                      {project.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
