import React from 'react';
import { FiBell, FiSearch, FiUser } from 'react-icons/fi';

const Header = () => {
  return (
    <header className="bg-white/60 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-20">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center flex-1">
          <div className="relative w-full max-w-md">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders, products or customers..."
              className="w-full bg-white/80 px-4 py-2 pl-10 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <button className="relative text-gray-600 hover:text-gray-900 focus:outline-none">
            <FiBell size={20} />
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 text-xs font-semibold text-white bg-red-500 rounded-full">3</span>
          </button>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-white shadow"> 
              <FiUser />
            </div>
            <div className="hidden sm:block text-sm">
              <p className="font-semibold">Admin User</p>
              <p className="text-gray-500 text-xs">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
