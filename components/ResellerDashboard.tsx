import React from 'react';
import { 
  Share2, 
  Download, 
  MessageCircle, 
  Star, 
  ShieldCheck, 
  Clock, 
  AlertCircle,
  TrendingUp
} from 'lucide-react';

const products = [
  { id: 1, name: 'Cotton Silk Ethnic Saree', price: 899, margin: 150, image: 'https://picsum.photos/seed/saree/300/300', rating: 4.8 },
  { id: 2, name: 'Wireless Noise Cancelling Pods', price: 1299, margin: 250, image: 'https://picsum.photos/seed/pods/300/300', rating: 4.5 },
  { id: 3, name: 'Smart Fitness Tracker v4', price: 699, margin: 120, image: 'https://picsum.photos/seed/watch/300/300', rating: 4.2 },
  { id: 4, name: 'Eco-Friendly Bamboo Towel Set', price: 450, margin: 80, image: 'https://picsum.photos/seed/towel/300/300', rating: 4.9 },
];

const ResellerDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Reseller Perks Banner */}
      <div className="bg-gradient-to-r from-pink-500 to-rose-600 rounded-2xl p-6 text-white shadow-lg overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-md">
            <h2 className="text-2xl font-bold mb-2">Weekend Profit Boost! 🚀</h2>
            <p className="text-rose-100 mb-4 opacity-90">Get 10% extra margin on all Ethnic wear sales this Saturday & Sunday. Share your catalogs now!</p>
            <div className="flex gap-4">
              <button className="px-6 py-2.5 bg-white text-rose-600 font-bold rounded-xl text-sm shadow-xl hover:bg-rose-50 transition-colors">Share Catalog</button>
              <button className="px-6 py-2.5 bg-rose-700 text-white font-bold rounded-xl text-sm hover:bg-rose-800 transition-colors">View Details</button>
            </div>
          </div>
          <div className="hidden lg:flex flex-col items-center gap-2 p-4 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm">
            <span className="text-sm font-medium opacity-80 uppercase tracking-widest">Available Credit</span>
            <span className="text-3xl font-black">₹4,250</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-800">Hot Catalogs For You</h3>
            <div className="flex gap-2">
              <button className="p-2 bg-white border border-slate-200 rounded-lg"><Clock size={18} /></button>
              <button className="p-2 bg-white border border-slate-200 rounded-lg"><Star size={18} /></button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {products.map(p => (
              <div key={p.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-lg transition-all flex flex-col group">
                <div className="relative h-48 overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur shadow-sm rounded-full px-2 py-1 flex items-center gap-1">
                    <Star size={12} className="text-amber-500 fill-amber-500" />
                    <span className="text-[10px] font-bold text-slate-700">{p.rating}</span>
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h4 className="text-sm font-semibold text-slate-800 line-clamp-2 mb-2">{p.name}</h4>
                  <div className="mt-auto">
                    <div className="flex justify-between items-end mb-3">
                      <div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">Base Price</p>
                        <p className="text-lg font-black text-slate-900">₹{p.price}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wide">Your Margin</p>
                        <p className="text-lg font-black text-emerald-600">₹{p.margin}</p>
                      </div>
                    </div>
                    <button className="w-full py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm">
                      <MessageCircle size={14} />
                      Share on WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold mb-4">Pending Orders Track</h3>
            <div className="space-y-3">
              {[
                { id: 'ORD-7291', customer: 'Anjali Sharma', status: 'In Transit', risk: 'Low' },
                { id: 'ORD-7304', customer: 'Rahul Verma', status: 'Processing', risk: 'High' },
                { id: 'ORD-7312', customer: 'Sita Gupta', status: 'Out for Delivery', risk: 'Low' },
              ].map(ord => (
                <div key={ord.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-lg border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-400">
                      IMG
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{ord.id}</p>
                      <p className="text-xs text-slate-500">{ord.customer}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Status</p>
                      <p className="text-xs font-semibold text-indigo-600">{ord.status}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">RTO Risk</p>
                      <p className={`text-xs font-bold ${ord.risk === 'High' ? 'text-rose-600' : 'text-emerald-600'}`}>{ord.risk}</p>
                    </div>
                    <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                      <ChevronRight size={18} className="text-slate-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4">Earnings Snapshot</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                  {/* Fixed: TrendingUp was used but not imported */}
                  <TrendingUp size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Pending Earnings</p>
                  <p className="text-xl font-bold text-slate-900">₹8,450</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Withdrawn Total</p>
                  <p className="text-xl font-bold text-slate-900">₹1,24,900</p>
                </div>
              </div>
              <button className="w-full py-3 border-2 border-slate-100 text-slate-600 font-bold rounded-xl text-sm hover:bg-slate-50">View Statement</button>
            </div>
          </div>

          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle size={20} className="text-amber-600" />
              <h4 className="font-bold text-amber-800 text-sm">Reseller Tip</h4>
            </div>
            <p className="text-xs text-amber-700 leading-relaxed mb-4">
              AI suggests contacting <b>Rahul Verma</b> for his order <b>ORD-7304</b>. 
              Orders to Tier-3 locations with COD have a higher return probability. 
              A quick confirmation call reduces RTO by 40%.
            </p>
            <button className="w-full py-2 bg-amber-600 text-white rounded-lg text-xs font-bold shadow-sm">
              Call Customer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResellerDashboard;

const ChevronRight: React.FC<{ size: number, className: string }> = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m9 18 6-6-6-6"/>
  </svg>
);