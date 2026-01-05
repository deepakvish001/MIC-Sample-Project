
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  Truck, 
  TrendingUp, 
  AlertCircle, 
  Settings, 
  ShoppingBag,
  Bell,
  Search,
  Menu,
  ChevronRight,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { UserRole } from './types';
import SupplierDashboard from './components/SupplierDashboard';
import ResellerDashboard from './components/ResellerDashboard';
import LogisticsDashboard from './components/LogisticsDashboard';
import AdminDashboard from './components/AdminDashboard';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [activeRole, setActiveRole] = useState<UserRole>('ADMIN');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const renderDashboard = () => {
    switch (activeRole) {
      case 'SUPPLIER': return <SupplierDashboard />;
      case 'RESELLER': return <ResellerDashboard />;
      case 'LOGISTICS': return <LogisticsDashboard />;
      case 'ADMIN': return <AdminDashboard />;
      default: return <AdminDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Role Switcher (Demo Purposes) */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-wrap gap-2 p-2 bg-white rounded-xl shadow-2xl border border-slate-200">
        {(['SUPPLIER', 'RESELLER', 'LOGISTICS', 'ADMIN'] as UserRole[]).map(role => (
          <button
            key={role}
            onClick={() => setActiveRole(role)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeRole === role 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      <Sidebar 
        activeRole={activeRole} 
        isOpen={isSidebarOpen} 
        setIsOpen={setSidebarOpen} 
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-100 rounded-lg lg:hidden">
              <Menu size={20} />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search orders, products, resellers..." 
                className="pl-10 pr-4 py-2 bg-slate-100 rounded-full text-sm border-transparent focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 w-64 md:w-96 transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-6">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full border border-green-100">
              <ShieldCheck size={16} />
              <span className="text-xs font-medium">System Secure</span>
            </div>
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border-2 border-white shadow-sm ring-1 ring-slate-200"></div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                  {activeRole.charAt(0) + activeRole.slice(1).toLowerCase()} Hub
                </h1>
                <p className="text-slate-500 mt-1">AI-powered insights for your {activeRole.toLowerCase()} operations.</p>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                  <RefreshCw size={16} />
                  Sync Data
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 shadow-sm transition-colors">
                  Export Report
                </button>
              </div>
            </div>

            {renderDashboard()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
