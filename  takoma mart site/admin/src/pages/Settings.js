import React from 'react';

const Settings = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-6">General Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-2">Store Name</label>
              <input type="text" defaultValue="Takoma Mart" className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Store Email</label>
              <input type="email" defaultValue="support@takomamart.com" className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Phone Number</label>
              <input type="tel" defaultValue="(555) 123-4567" className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg">
              Save Changes
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-6">Payment Methods</h2>
          <div className="space-y-4">
            <label className="flex items-center">
              <input type="checkbox" defaultChecked className="mr-2" />
              <span>Stripe</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" defaultChecked className="mr-2" />
              <span>PayPal</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" defaultChecked className="mr-2" />
              <span>Apple Pay</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" defaultChecked className="mr-2" />
              <span>Google Pay</span>
            </label>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg">
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
