import React from 'react';

const OrderHistory = () => {
  const orders = [
    {
      id: 1,
      orderNumber: '#12345',
      date: '2024-01-15',
      status: 'Delivered',
      total: '$28.05',
      items: 3,
    },
    {
      id: 2,
      orderNumber: '#12346',
      date: '2024-01-08',
      status: 'Delivered',
      total: '$45.50',
      items: 5,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Order History</h1>

      {orders.length === 0 ? (
        <p className="text-gray-600">No orders yet</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-lg font-bold">{order.orderNumber}</h3>
                  <p className="text-gray-600">{order.date}</p>
                  <p className="text-sm text-gray-600">{order.items} items</p>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                  <p className="text-2xl font-bold text-green-600">{order.total}</p>
                  <p className={`text-sm font-bold ${order.status === 'Delivered' ? 'text-green-600' : 'text-blue-600'}`}>
                    {order.status}
                  </p>
                  <button className="mt-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
