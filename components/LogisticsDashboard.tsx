
import React from 'react';
import { Truck, MapPin, Activity, AlertCircle, CheckCircle } from 'lucide-react';

const LogisticsDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatusTile label="In Transit" value="1,842" color="indigo" />
        <StatusTile label="Out for Delivery" value="425" color="emerald" />
        <StatusTile label="RTO Pending" value="112" color="rose" />
        <StatusTile label="Attempted (Failed)" value="84" color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Operational Heatmap</h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Normal
              </span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span> Congested
              </span>
            </div>
          </div>
          <div className="h-96 bg-slate-100 rounded-xl relative overflow-hidden flex items-center justify-center">
             <div className="text-slate-400 text-sm font-medium flex flex-col items-center">
               <MapPin size={48} className="mb-2 opacity-20" />
               Regional Logistics Map Placeholder
               <p className="text-[10px] mt-1 opacity-50 uppercase tracking-widest">India Network Grid</p>
             </div>
             {/* Simple simulation of nodes */}
             <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-emerald-500/30 rounded-full animate-ping"></div>
             <div className="absolute top-1/2 right-1/4 w-6 h-6 bg-rose-500/30 rounded-full animate-pulse"></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Route Efficiency AI</h3>
          <div className="space-y-6">
             <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
               <div className="flex items-center gap-2 mb-2">
                 <Activity size={18} className="text-indigo-600" />
                 <span className="font-bold text-indigo-900 text-sm">Cluster Optimization</span>
               </div>
               <p className="text-xs text-indigo-700 leading-relaxed">
                 AI has recalculated routes for <b>Gurgaon Hub</b>. 14% fuel saving predicted by consolidating Tier-3 rural drops.
               </p>
             </div>

             <div className="space-y-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Alerts</p>
                {[
                  { msg: 'Fog alert in Northern Region affecting delivery SLA', type: 'warning' },
                  { msg: 'Fuel cost optimization applied to Western cluster', type: 'info' }
                ].map((alert, i) => (
                  <div key={i} className={`flex gap-3 p-3 rounded-lg ${alert.type === 'warning' ? 'bg-rose-50 text-rose-700' : 'bg-blue-50 text-blue-700'}`}>
                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    <span className="text-xs font-medium">{alert.msg}</span>
                  </div>
                ))}
             </div>

             <div className="pt-6 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-800 mb-4">Last Mile Success Rate</h4>
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16">
                    <svg viewBox="0 0 36 36" className="w-16 h-16 transform -rotate-90">
                      <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" strokeWidth="3" />
                      <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="88, 100" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-emerald-600">88%</div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-700">Average TAT: 2.4 Days</p>
                    <p className="text-[10px] text-slate-400 uppercase">Within Target Zone</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatusTile: React.FC<{ label: string, value: string, color: 'indigo'|'emerald'|'rose'|'amber' }> = ({ label, value, color }) => {
  const colors = {
    indigo: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    emerald: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    rose: 'text-rose-600 bg-rose-50 border-rose-100',
    amber: 'text-amber-600 bg-amber-50 border-amber-100',
  };
  return (
    <div className={`p-4 rounded-2xl border ${colors[color]} flex flex-col items-center justify-center text-center`}>
      <span className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">{label}</span>
      <span className="text-2xl font-black">{value}</span>
    </div>
  );
};

export default LogisticsDashboard;
