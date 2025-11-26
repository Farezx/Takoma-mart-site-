import React from 'react';
import { FiTrendingUp, FiShoppingCart, FiUsers, FiBox } from 'react-icons/fi';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const stats = [
    { label: 'Total Revenue', value: '$48,500', change: '+12%', icon: FiTrendingUp, color: 'from-indigo-500 to-green-400' },
    { label: 'Total Orders', value: '1,250', change: '+5%', icon: FiShoppingCart, color: 'from-emerald-400 to-green-600' },
    { label: 'Total Users', value: '3,850', change: '+8%', icon: FiUsers, color: 'from-violet-400 to-pink-500' },
    { label: 'Total Products', value: '450', change: '+2%', icon: FiBox, color: 'from-yellow-400 to-orange-500' },
  ];

  const chartData = [
    { name: 'Jan', sales: 400, orders: 240 },
    { name: 'Feb', sales: 300, orders: 221 },
    { name: 'Mar', sales: 200, orders: 229 },
    { name: 'Apr', sales: 278, orders: 200 },
    { name: 'May', sales: 189, orders: 220 },
    { name: 'Jun', sales: 239, orders: 250 },
  ];

  return (
    <div className="p-6 lg:p-10 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of recent sales, orders and user activity</p>
      </div>

      {/* Stats Grid - modern glass cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="relative overflow-hidden rounded-xl bg-white/60 backdrop-blur-sm shadow-md border border-white/40 p-5 hover:shadow-lg transition-transform transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <h3 className="text-2xl lg:text-3xl font-bold mt-2">{stat.value}</h3>
                  <p className="text-sm mt-2 text-green-600 font-medium">{stat.change}</p>
                </div>

                <div className={`p-3 rounded-lg text-white bg-gradient-to-br ${stat.color} shadow-sm`}>
                  <Icon size={22} />
                </div>
              </div>

              <div className="absolute -bottom-6 -right-10 opacity-20 w-40 h-40 rounded-full bg-gradient-to-br from-white/40 to-transparent blur-xl"></div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-xl bg-white/60 backdrop-blur-sm border border-white/40 shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Sales Trend</h2>
            <p className="text-sm text-gray-500">Last 6 months</p>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e6e6e6" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#06b6d4" strokeWidth={3} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl bg-white/60 backdrop-blur-sm border border-white/40 shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Orders vs Sales</h2>
            <p className="text-sm text-gray-500">Compare order volume and revenue</p>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e6e6e6" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Bar dataKey="orders" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="sales" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
