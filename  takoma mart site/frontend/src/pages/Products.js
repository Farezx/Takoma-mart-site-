import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Products = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const products = [
    { id: 1, name: 'Organic Tomatoes', price: 3.99, category: 'Produce' },
    { id: 2, name: 'Milk 1L', price: 2.99, category: 'Dairy' },
    { id: 3, name: 'Whole Wheat Bread', price: 2.49, category: 'Bakery' },
    { id: 4, name: 'Salmon Fillet', price: 12.99, category: 'Seafood' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Shop Products</h1>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
        >
          <option value="">All Categories</option>
          <option value="produce">Fresh Produce</option>
          <option value="dairy">Dairy & Eggs</option>
          <option value="meat">Meat & Seafood</option>
          <option value="bakery">Bakery</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ y: -8 }}
            className="bg-white rounded-lg shadow-lg overflow-hidden"
          >
            <div className="bg-gradient-to-br from-green-100 to-blue-100 h-48 flex items-center justify-center">
              <span className="text-5xl">🥬</span>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{product.category}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-green-600">${product.price}</span>
                <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Products;
