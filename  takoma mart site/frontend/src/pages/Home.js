import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  const categories = [
    { name: 'Fresh Produce', icon: '🥬', color: 'bg-green-100' },
    { name: 'Dairy & Eggs', icon: '🥛', color: 'bg-blue-100' },
    { name: 'Meat & Seafood', icon: '🥩', color: 'bg-red-100' },
    { name: 'Bakery', icon: '🍞', color: 'bg-yellow-100' },
    { name: 'Beverages', icon: '🍹', color: 'bg-purple-100' },
    { name: 'Snacks', icon: '🍿', color: 'bg-orange-100' },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-emerald-50 to-cyan-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4">
              Fresh groceries, delivered with care
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Shop local produce and pantry essentials — fast delivery, great prices.
            </p>
            <Link
              to="/products"
              className="inline-block bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition transform hover:-translate-y-0.5"
            >
              Shop Now
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              className={`${cat.color} p-6 rounded-xl text-center cursor-pointer transition shadow-sm hover:shadow-md`}
            >
              <div className="text-4xl mb-2">{cat.icon}</div>
              <h3 className="font-semibold text-gray-800">{cat.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100"
            >
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 h-48 flex items-center justify-center">
                <span className="text-5xl">🥗</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2">Product {i}</h3>
                <p className="text-gray-600 text-sm mb-4">Fresh organic product</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-emerald-600">$5.99</span>
                  <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 shadow-sm">Add</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
