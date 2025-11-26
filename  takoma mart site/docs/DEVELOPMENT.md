# Takoma Mart - Development Guide

## Development Workflow

### 1. Setting Up Development Environment

```bash
# Install all dependencies
npm run install-all

# Or install individually
cd backend && npm install
cd ../frontend && npm install
cd ../admin && npm install
cd ../staff && npm install
```

### 2. Start Development Servers

**Option A: Separate Terminals**
```bash
# Terminal 1 - Backend
cd backend && npm start

# Terminal 2 - Frontend
cd frontend && npm start

# Terminal 3 - Admin
cd admin && npm start

# Terminal 4 - Staff
cd staff && npm start
```

**Option B: Using Concurrently**
```bash
npm run dev
```

### 3. API Development

Backend endpoints are in `backend/routes/`:
- `auth.js` - Authentication routes
- `products.js` - Product management
- `orders.js` - Order management
- `payments.js` - Payment processing
- `admin.js` - Admin functions
- `staff.js` - Staff functions

To add a new endpoint:
```javascript
// backend/routes/example.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Hello World' });
});

module.exports = router;
```

Then add to `server.js`:
```javascript
app.use('/api/example', require('./routes/example.js'));
```

### 4. Frontend Development

Components are in `frontend/src/components/`:
- Navigation components
- Reusable UI components
- Layout components

Pages are in `frontend/src/pages/`:
- Home
- Products
- Cart
- Checkout
- Order History
- Profile
- Login/Register

To add a new page:
```javascript
// frontend/src/pages/NewPage.js
import React from 'react';

export default function NewPage() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">New Page</h1>
    </div>
  );
}
```

Then add route in `App.js`:
```javascript
import NewPage from './pages/NewPage';

<Route path="/new-page" element={<NewPage />} />
```

### 5. Admin Dashboard Development

Structure in `admin/src/`:
- `pages/` - Admin pages (Dashboard, Products, Orders, etc.)
- `components/` - Reusable components (Sidebar, Header)

### 6. Staff Dashboard Development

Single page app in `staff/src/App.js`

### 7. Database Operations

Using MongoDB models:

```javascript
// Create
const user = new User({ email: 'test@example.com', password: 'pass' });
await user.save();

// Read
const user = await User.findById(id);
const users = await User.find({ role: 'admin' });

// Update
await User.findByIdAndUpdate(id, { firstName: 'John' }, { new: true });

// Delete
await User.findByIdAndDelete(id);
```

### 8. Testing API

**Using Curl:**
```bash
# Get all products
curl http://localhost:5000/api/products

# Get specific product
curl http://localhost:5000/api/products/1

# Create product (requires auth)
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Test","price":9.99}'
```

**Using Postman:**
1. Create collection for Takoma Mart
2. Add requests for each endpoint
3. Save environment variables
4. Test with different scenarios

### 9. Authentication Testing

```javascript
// Get JWT token from login response
const { token } = response.data;

// Use in header for protected endpoints
fetch('http://localhost:5000/api/users/profile', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

### 10. Debugging

**Backend:**
```bash
# Add console logs
console.log('User:', user);

# Or use Node debugger
node inspect server.js
```

**Frontend:**
```javascript
// React DevTools browser extension
// Redux DevTools (if using Redux)
console.log('Component rendered');
```

### 11. Code Style

**Follow these conventions:**
- Use consistent indentation (2 spaces)
- Use const/let instead of var
- Use arrow functions
- Add JSDoc comments for functions
- Use meaningful variable names

```javascript
/**
 * Get user by ID
 * @param {string} id - User ID
 * @returns {Promise<Object>} User object
 */
const getUserById = async (id) => {
  const user = await User.findById(id);
  return user;
};
```

### 12. Version Control

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
git add .

# Commit changes
git commit -m "feat: Add new feature"

# Push to repository
git push origin feature/new-feature

# Create pull request
```

### 13. Common Commands

```bash
# Install new package
npm install package-name

# Install dev dependency
npm install --save-dev package-name

# Remove package
npm uninstall package-name

# Update packages
npm update

# Check for outdated packages
npm outdated

# Run tests
npm test

# Build for production
npm run build
```

### 14. Troubleshooting

**Port already in use:**
```bash
# Kill process on port
lsof -i :5000
kill -9 <PID>
```

**Database connection error:**
```bash
# Ensure MongoDB is running
mongod

# Or check connection string in .env
```

**Module not found:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

Happy coding! 🚀
