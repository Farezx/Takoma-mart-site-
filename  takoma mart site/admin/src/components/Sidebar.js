import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiBox, FiShoppingCart, FiUsers, FiBarChart2, FiSettings } from 'react-icons/fi';

const Sidebar = ({ open }) => {
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', icon: FiHome, path: '/' },
    { label: 'Products', icon: FiBox, path: '/products' },
    { label: 'Orders', icon: FiShoppingCart, path: '/orders' },
    { label: 'Users', icon: FiUsers, path: '/users' },
    { label: 'Analytics', icon: FiBarChart2, path: '/analytics' },
    { label: 'Settings', icon: FiSettings, path: '/settings' },
  ];

  return (
    <aside className={`${open ? 'w-64' : 'w-20'} bg-gradient-to-b from-gray-900/95 to-gray-800/95 text-white transition-all duration-300 flex flex-col`}>
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`rounded-md p-2 bg-white/10 ${open ? '' : 'mx-auto'}`}>
            <span className="text-lg">🛒</span>
          </div>
          {open && <h1 className="font-bold text-lg tracking-tight">Takoma Mart Admin</h1>}
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              title={open ? undefined : item.label}
              className={`flex items-center space-x-4 px-3 py-2 rounded-lg transition-all duration-200 ${
                isActive ? 'bg-gradient-to-r from-emerald-500/80 to-teal-400/70 shadow-md' : 'hover:bg-white/5'
              }`}
            >
              <div className={`p-2 rounded-md ${isActive ? 'bg-white/20' : 'bg-white/5'}`}>
                <Icon size={18} />
              </div>
              {open && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/6">
        <button className="w-full bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white py-2 rounded-lg transition flex items-center justify-center space-x-2">
          <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7"/></svg>
          {open ? <span>Logout</span> : <span className="sr-only">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
