import React, { useState } from 'react';
import { FiCheck, FiX, FiPrinter, FiClock } from 'react-icons/fi';

function App() {
  const [orders, setOrders] = useState([
    { id: 1, orderNo: '#12345', customer: 'John Doe', items: 3, total: '$28.05', status: 'Pending', time: '2:30 PM' },
    { id: 2, orderNo: '#12346', customer: 'Jane Smith', items: 5, total: '$45.50', status: 'Preparing', time: '2:45 PM' },
    { id: 3, orderNo: '#12347', customer: 'Bob Wilson', items: 2, total: '$15.99', status: 'Ready', time: '3:00 PM' },
  ]);

  const handleStatusUpdate = (id, newStatus) => {
    setOrders(orders.map(order => 
      order.id === id ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Preparing': return 'bg-blue-100 text-blue-800';
      case 'Ready': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white/60 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">🛒 Takoma Mart - Staff</h1>
            <p className="text-sm text-gray-500">Manage orders and prepare for pickup</p>
          </div>
          <div className="text-sm text-gray-600">Pending: <span className="font-semibold text-amber-600">{orders.filter(o => o.status === 'Pending').length}</span></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Orders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order) => (
            <div key={order.id} className={`relative bg-white rounded-2xl p-5 shadow-sm border ${
              order.status === 'Ready' ? 'border-green-200' : 
              order.status === 'Preparing' ? 'border-blue-200' : 
              'border-yellow-200'
            }`}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold">{order.orderNo}</h3>
                  <p className="text-sm text-gray-600">{order.customer}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>

              <div className="mb-4 text-sm text-gray-600">
                <p className="flex items-center gap-2"><FiClock />{order.time}</p>
                <p className="mt-1">{order.items} items • {order.total}</p>
              </div>

              <div className="flex gap-2">
                {order.status === 'Pending' && (
                  <button
                    onClick={() => handleStatusUpdate(order.id, 'Preparing')}
                    className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 text-white py-2 rounded-lg transition"
                  >
                    <FiCheck size={18} /> Start
                  </button>
                )}
                {order.status === 'Preparing' && (
                  <button
                    onClick={() => handleStatusUpdate(order.id, 'Ready')}
                    className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-700 text-white py-2 rounded-lg transition"
                  >
                    <FiCheck size={18} /> Ready
                  </button>
                )}
                <button className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 rounded-lg transition">
                  <FiPrinter size={18} /> Print
                </button>
                {order.status === 'Pending' && (
                  <button
                    onClick={() => handleStatusUpdate(order.id, 'Cancelled')}
                    className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                  >
                    <FiX size={18} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {orders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-xl">No orders to prepare</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
