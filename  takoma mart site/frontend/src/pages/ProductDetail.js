import React from 'react';

const ProductDetail = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-gray-100 h-96 flex items-center justify-center rounded-lg">
          <span className="text-8xl">🥬</span>
        </div>

        <div>
          <h1 className="text-4xl font-bold mb-4">Organic Fresh Tomatoes</h1>
          <div className="flex items-center mb-4">
            <span className="text-yellow-400">★★★★★</span>
            <span className="text-gray-600 ml-2">(128 reviews)</span>
          </div>

          <p className="text-xl text-green-600 font-bold mb-4">$5.99</p>
          <p className="text-gray-600 mb-6">
            Fresh, organic tomatoes sourced directly from local farms. Perfect for salads, cooking, and more.
          </p>

          <div className="mb-6">
            <label className="block text-sm font-bold mb-2">Quantity:</label>
            <input type="number" min="1" defaultValue="1" className="w-20 px-3 py-2 border rounded" />
          </div>

          <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg w-full mb-4">
            Add to Cart
          </button>

          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-bold mb-2">Product Details</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>✓ Weight: 1 lb</li>
              <li>✓ Organic certified</li>
              <li>✓ Free delivery on orders over $50</li>
              <li>✓ 30-day satisfaction guarantee</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
