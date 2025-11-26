import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiMenu } from 'react-icons/fi';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/60 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white shadow">🛒</div>
            <span className="text-lg font-extrabold text-gray-900">Takoma Mart</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/products" className="text-gray-700 hover:text-emerald-600 px-3 py-2 rounded-md hover:bg-white/50">Products</Link>
            <Link to="/orders" className="text-gray-700 hover:text-emerald-600 px-3 py-2 rounded-md hover:bg-white/50">Orders</Link>
            <Link to="/profile" className="text-gray-700 hover:text-emerald-600 px-3 py-2 rounded-md hover:bg-white/50">Profile</Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative text-gray-700 hover:text-emerald-600">
              <FiShoppingCart className="text-2xl" />
              <span className="absolute -top-2 -right-2 inline-flex items-center justify-center w-5 h-5 text-xs font-semibold text-white bg-red-500 rounded-full">3</span>
            </Link>
            <Link to="/profile" className="hidden sm:flex items-center gap-2 text-gray-700 hover:text-emerald-600">
              <FiUser className="text-2xl" />
              <span className="text-sm font-medium">Hi, Guest</span>
            </Link>

            <button className="md:hidden text-2xl text-gray-700">
              <FiMenu />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
