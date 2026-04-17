import React from 'react';
import { LayoutDashboard, Map as MapIcon, Route, LogOut, Menu, X, User } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: 'dashboard' | 'pois' | 'tours' | 'voice';
  onTabChange: (tab: 'dashboard' | 'pois' | 'tours' | 'voice') => void;
  onLogout: () => void;
  username: string;
  role: 'ADMIN' | 'OWNER' | 'GUEST';
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, onLogout, username, role }) => {
  const [isOpen, setIsOpen] = React.useState(true);

  const navItems = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard, roles: ['ADMIN', 'OWNER'] },
    { id: 'pois', label: role === 'ADMIN' ? 'Quản lý POI' : 'Cửa hàng của tôi', icon: MapIcon, roles: ['ADMIN', 'OWNER'] },
    { id: 'tours', label: 'Quản lý Tour', icon: Route, roles: ['ADMIN'] },
    { id: 'voice', label: 'Quản lý Voice', icon: User, roles: ['ADMIN', 'OWNER'] },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md border border-slate-200"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-72 bg-[#121a2e] text-slate-300 transition-transform duration-300 lg:translate-x-0 flex flex-col border-r border-slate-800",
        !isOpen && "-translate-x-full"
      )}>
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <MapIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">GPS Admin</h1>
            <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Control Center</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.filter(item => item.roles.includes(role)).map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id as any)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-200",
                activeTab === item.id 
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-white" : "text-slate-500")} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto border-t border-slate-800">
          <div className="flex items-center gap-3 px-4 py-4 mb-4 bg-[#0a0f1e] rounded-2xl border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700 text-emerald-400 font-black">
              {username[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{username}</p>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-wider">{role}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold text-red-400 hover:bg-red-400/10 transition-all duration-200"
          >
            <LogOut className="w-5 h-5" />
            Đăng xuất
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
