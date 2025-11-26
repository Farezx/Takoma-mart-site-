import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Users = () => {
  const [users] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '(555) 123-4567', joinDate: '2024-01-01', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '(555) 234-5678', joinDate: '2024-01-05', status: 'Active' },
    { id: 3, name: 'Bob Wilson', email: 'bob@example.com', phone: '(555) 345-6789', joinDate: '2024-01-10', status: 'Inactive' },
  ]);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">User Management</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-4 text-left font-bold">Name</th>
              <th className="px-6 py-4 text-left font-bold">Email</th>
              <th className="px-6 py-4 text-left font-bold">Phone</th>
              <th className="px-6 py-4 text-left font-bold">Join Date</th>
              <th className="px-6 py-4 text-left font-bold">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-bold">{user.name}</td>
                <td className="px-6 py-4 flex items-center space-x-2">
                  <FiMail /> <span>{user.email}</span>
                </td>
                <td className="px-6 py-4">{user.phone}</td>
                <td className="px-6 py-4">{user.joinDate}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                    user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
