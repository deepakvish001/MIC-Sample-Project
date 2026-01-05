
import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Users, 
  ShoppingBag, 
  AlertTriangle, 
  TrendingUp, 
  ChevronRight,
  ShieldAlert,
  Zap,
  Globe
} from 'lucide-react';
import { getBusinessInsights } from '../services/geminiService';

const data = [
  { name: 'Mon', sales: 4000, returns: 400 },
  { name: 'Tue', sales: 3000, returns: 600 },
  { name: 'Wed', sales: 2000, returns: 100 },
  { name: 'Thu', sales: 2780, returns: 300 },
  { name: 'Fri', sales: 1890, returns: 900 },
  { name: 'Sat', sales: 2390, returns: 500 },
  { name: 'Sun', sales: 3490, returns: 200 },
];

const COLORS = ['#6366f1', '#f43f5e', '#10b981', '#f59e0b'];

const AdminDashboard: React.FC = () => {
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      const res = await getBusinessInsights("Current network size: 20k resellers, 500 suppliers. Weekly growth 12%. RTO rate 22%. Fraud signals in electronics.");
      setInsights(res);
      setLoading(false);
    };
    fetchInsights();
  }, []);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<ShoppingBag className="text-indigo-600" />} 
          label="Total Gross Volume" 
          value="₹1.24 Cr" 
          change="+18.2%" 
          positive={true}
        />
        <StatCard 
          icon={<Users className="text-emerald-600" />} 
          label="Active Resellers" 
          value="24,512" 
          change="+5.4%" 
          positive={true}
        />
        <StatCard 
          icon={<AlertTriangle className="text-rose-600" />} 
          label="RTO Rate" 
          value="21.8%" 
          change="-2.1%" 
          positive={true}
        />
        <StatCard 
          icon={<TrendingUp className="text-amber-600" />} 
          label="Net Margin" 
          value="7.4%" 
          change="+0.8%" 
          positive={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Revenue vs Returns</h3>
              <p className="text-sm text-slate-500">Weekly performance across India network</p>
            </div>
            <select className="bg-slate-50 border border-slate-200 rounded-lg text-sm px-3 py-1.5 font-medium text-slate-600">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="returns" stroke="#f43f5e" strokeWidth={3} fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Sidebar */}
        <div className="bg-indigo-900 text-white p-6 rounded-2xl shadow-xl flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Zap size={120} />
          </div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
                <Zap size={18} />
              </div>
              <h3 className="font-bold text-lg">AI Business Advisor</h3>
            </div>
            
            {loading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-200"></div>
              </div>
            ) : (
              <div className="flex-1 space-y-6">
                <div className="space-y-3">
                  <p className="text-indigo-100 text-sm italic">"Current assessment shows {insights?.riskAssessment} risk levels."</p>
                  <ul className="space-y-3">
                    {insights?.insights.slice(0, 3).map((insight: string, idx: number) => (
                      <li key={idx} className="flex gap-3 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0"></div>
                        <span className="leading-tight opacity-90">{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-6 border-t border-indigo-800 space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-indigo-300">Dynamic Margin Recom.</span>
                    <span className="font-bold text-emerald-400">+{insights?.recommendedDynamicPricingAdjustment}%</span>
                  </div>
                  <div className="w-full bg-indigo-950/50 rounded-full h-2">
                    <div className="bg-indigo-400 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                  <button className="w-full py-3 bg-white text-indigo-950 font-bold rounded-xl text-sm hover:bg-indigo-50 transition-colors shadow-lg">
                    Approve Adjustments
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fraud Detection & Network Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <ShieldAlert className="text-rose-500" size={20} />
              Fraud Prevention Desk
            </h3>
            <span className="text-xs font-bold text-rose-500 px-2 py-1 bg-rose-50 rounded-full">3 High Priority</span>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                    <Users size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">High Frequency Returns: ID-{9872+i}</h4>
                    <p className="text-xs text-slate-500">Tier-3 City Hub • Flagged for RTO Loop</p>
                  </div>
                </div>
                <button className="text-indigo-600 font-bold text-xs hover:underline">Investigate</button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Globe className="text-emerald-500" size={20} />
              Regional Logistics Health
            </h3>
            <button className="text-indigo-600 text-sm font-medium">View Heatmap</button>
          </div>
          <div className="space-y-5">
            {[
              { region: 'Northern Plains', efficiency: 94, status: 'Stable' },
              { region: 'Southern Coastal', efficiency: 81, status: 'Delay Risk' },
              { region: 'Central Rural', efficiency: 88, status: 'Stable' }
            ].map(reg => (
              <div key={reg.region} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-slate-700">{reg.region}</span>
                  <span className={reg.efficiency > 90 ? 'text-emerald-600' : 'text-amber-600'}>{reg.efficiency}% Delivery Index</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div 
                    className={`h-1.5 rounded-full ${reg.efficiency > 90 ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                    style={{width: `${reg.efficiency}%`}}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, change: string, positive: boolean }> = ({ icon, label, value, change, positive }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
      <div className={`text-xs font-bold px-2 py-1 rounded-full ${positive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
        {change}
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium mb-1">{label}</h3>
    <p className="text-2xl font-bold text-slate-900">{value}</p>
  </div>
);

export default AdminDashboard;
