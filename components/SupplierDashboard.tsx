
import React from 'react';
import { 
  Package, 
  Truck, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Box, 
  CheckCircle2, 
  RotateCcw 
} from 'lucide-react';

const SupplierDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Supplier Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Demand Forecast (7d)</h3>
            <ArrowUpRight className="text-emerald-500" size={20} />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">4.2k</span>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+12% vs last week</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">Predicted demand for Ethnic Wear category</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Inventory Health</h3>
            <Box className="text-indigo-500" size={20} />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">92%</span>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">Stock out risk: Medium</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">Refill 300 units of "Silk Saree" soon</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Quality Score</h3>
            <CheckCircle2 className="text-emerald-500" size={20} />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">4.8/5</span>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Top 5% Supplier</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">Based on 1.2k customer reviews</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Orders Awaiting Dispatch</h3>
            <button className="text-indigo-600 text-sm font-bold">Print Bulk Manifest</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Product</th>
                  <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Qty</th>
                  <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Partner</th>
                  <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">SLA Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[1, 2, 3, 4].map(i => (
                  <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 shrink-0"></div>
                        <span className="text-sm font-bold text-slate-700">Silk Saree Variant {i}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm font-medium text-slate-600">x{i*2}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <Truck size={14} className="text-indigo-500" />
                        <span className="text-xs font-semibold text-slate-600">Shadowfax</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="px-2 py-1 bg-amber-50 text-amber-600 rounded-full text-[10px] font-black uppercase">
                        Expiring in 4h
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Return Analysis</h3>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center">
                <RotateCcw size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Return Rate</p>
                <p className="text-xl font-bold text-slate-900">4.2%</p>
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">Common Reasons</p>
              <div className="space-y-4">
                {[
                  { reason: 'Size/Fit Issues', percentage: 65, color: 'bg-indigo-500' },
                  { reason: 'Color Mismatch', percentage: 20, color: 'bg-amber-500' },
                  { reason: 'Quality Defect', percentage: 15, color: 'bg-rose-500' }
                ].map(r => (
                  <div key={r.reason} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-600">{r.reason}</span>
                      <span className="text-slate-400">{r.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${r.color}`} style={{width: `${r.percentage}%`}}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-indigo-50 p-4 rounded-xl mt-4">
              <p className="text-xs text-indigo-700 leading-relaxed">
                <b>AI Insight:</b> Improving descriptions for <i>Silk Saree Variant B</i> could reduce returns by 15% due to color clarity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupplierDashboard;
