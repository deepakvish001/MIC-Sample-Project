
import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  Truck, 
  TrendingUp, 
  Settings, 
  ShoppingBag,
  Heart,
  HelpCircle,
  FileText
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  activeRole: UserRole;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeRole, isOpen }) => {
  const commonLinks = [
    { icon: LayoutDashboard, label: 'Overview', active: true },
    { icon: FileText, label: 'Reports', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  const roleSpecificLinks: Record<UserRole, any[]> = {
    SUPPLIER: [
      { icon: Package, label: 'Inventory' },
      { icon: TrendingUp, label: 'Demand Forecasting' },
      { icon: Heart, label: 'Quality Analytics' },
    ],
    RESELLER: [
      { icon: ShoppingBag, label: 'My Store' },
      { icon: Users, label: 'My Customers' },
      { icon: TrendingUp, label: 'Earnings' },
    ],
    LOGISTICS: [
      { icon: Truck, label: 'Active Shipments' },
      { icon: TrendingUp, label: 'Route Optimization' },
      { icon: Package, label: 'Warehouse Load' },
    ],
    ADMIN: [
      { icon: Users, label: 'Partner Management' },
      { icon: Truck, label: 'Network Health' },
      { icon: TrendingUp, label: 'Market Trends' },
    ]
  };

  return (
    <aside className={`${isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-0'} fixed inset-y-0 left-0 z-40 transition-all duration-300 lg:relative lg:translate-x-0 bg-indigo-950 text-slate-100 flex flex-col shrink-0 overflow-hidden`}>
      <div className="h-16 flex items-center px-6 gap-3 bg-indigo-900/40">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 bg-indigo-600 rounded-sm transform rotate-45"></div>
        </div>
        <span className="text-xl font-bold tracking-tight">SocialBridge</span>
      </div>

      <nav className="flex-1 p-4 space-y-8 overflow-y-auto">
        <div>
          <p className="px-3 text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-4">Core Menu</p>
          <ul className="space-y-1">
            {commonLinks.map(link => (
              <li key={link.label}>
                <a href="#" className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${link.active ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-900/50 text-indigo-200'}`}>
                  <link.icon size={20} />
                  <span className="text-sm font-medium">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="px-3 text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-4">{activeRole} Features</p>
          <ul className="space-y-1">
            {roleSpecificLinks[activeRole].map(link => (
              <li key={link.label}>
                <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-indigo-900/50 text-indigo-200 transition-colors">
                  <link.icon size={20} />
                  <span className="text-sm font-medium">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="p-4 mt-auto">
        <div className="p-4 bg-indigo-900/40 rounded-xl border border-indigo-800">
          <p className="text-xs font-semibold text-indigo-300 mb-2">Need Help?</p>
          <button className="w-full flex items-center justify-center gap-2 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors">
            <HelpCircle size={14} />
            Support Center
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
