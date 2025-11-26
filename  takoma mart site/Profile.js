import React, { useState, useEffect } from 'react';

const Profile = () => {
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [file, setFile] = useState(null);
  const userId = '64bfa...' // replace with real user id from auth context

  useEffect(() => {
    // fetch current user profile to get existing avatar (placeholder UX)
    // fetch(`/api/users/${userId}`).then(r => r.json()).then(data => setAvatarPreview(data.user.profileImage));
  }, []);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    const reader = new FileReader();
    reader.onload = (ev) => setAvatarPreview(ev.target.result);
    reader.readAsDataURL(f);
  };

  const uploadAvatar = async () => {
    if (!file) return alert('Select an image first');
    const fd = new FormData();
    fd.append('avatar', file);
    try {
      const res = await fetch(`/api/users/${userId}/avatar`, {
        method: 'POST',
        body: fd
      });
      const json = await res.json();
      if (json.success) {
        alert('Profile image updated');
      } else {
        alert(json.error || 'Upload failed');
      }
    } catch (err) {
      console.error(err);
      alert('Upload failed');
    }
  };

  
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">My Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="md:col-span-2 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Personal Information</h2>

          <div className="flex items-center gap-6 mb-6">
            <div className="w-28 h-28 rounded-full bg-gray-100 overflow-hidden border">
              {avatarPreview ? (
                <img src={avatarPreview} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">🙂</div>
              )}
            </div>
            <div>
              <input id="avatar" type="file" accept="image/*" onChange={handleFileChange} />
              <div className="mt-3">
                <button onClick={uploadAvatar} className="bg-green-600 text-white px-4 py-2 rounded">Upload Photo</button>
              </div>
            </div>
          </div>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" defaultValue="John" className="px-4 py-2 border rounded-lg" />
              <input type="text" placeholder="Last Name" defaultValue="Doe" className="px-4 py-2 border rounded-lg" />
            </div>
            <input type="email" placeholder="Email" defaultValue="john@example.com" className="w-full px-4 py-2 border rounded-lg" />
            <input type="tel" placeholder="Phone" defaultValue="(555) 123-4567" className="w-full px-4 py-2 border rounded-lg" />

            <h3 className="text-xl font-bold mt-8 mb-4">Addresses</h3>
            <input type="text" placeholder="Street Address" className="w-full px-4 py-2 border rounded-lg" />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="City" className="px-4 py-2 border rounded-lg" />
              <input type="text" placeholder="State" className="px-4 py-2 border rounded-lg" />
            </div>
            <input type="text" placeholder="ZIP Code" className="w-full px-4 py-2 border rounded-lg" />

            <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg mt-6">
              Save Changes
            </button>
          </form>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-green-600 hover:underline">Order History</a></li>
              <li><a href="#" className="text-green-600 hover:underline">Saved Items</a></li>
              <li><a href="#" className="text-green-600 hover:underline">Reviews</a></li>
              <li><a href="#" className="text-green-600 hover:underline">Preferences</a></li>
              <li><a href="#" className="text-red-600 hover:underline">Logout</a></li>
            </ul>
          </div>

          <div className="bg-green-50 rounded-lg shadow-lg p-6 border-l-4 border-green-600">
            <h3 className="font-bold mb-2">💰 Member Benefits</h3>
            <p className="text-sm text-gray-600">Earn points on every purchase and unlock exclusive deals!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
