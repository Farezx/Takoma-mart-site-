# Takoma Mart - Quick Start Guide

## Welcome! 🎉

Welcome to Takoma Mart, your complete grocery ordering and management system.

### What's Included?

✅ **User App** - Modern grocery shopping interface
✅ **Admin Dashboard** - Complete store management
✅ **Staff Dashboard** - Fast order management
✅ **Backend API** - Powerful Node.js server
✅ **Full Documentation** - Setup & deployment guides

### Quick Installation (2 minutes)

```bash
# 1. Make install script executable
chmod +x install.sh

# 2. Run installation
./install.sh

# 3. Start applications
npm run dev
```

### Manual Installation

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
npm start  # Port 5000
```

**Frontend:**
```bash
cd frontend
npm install
npm start  # Port 3000
```

**Admin:**
```bash
cd admin
npm install
npm start  # Port 3001
```

**Staff:**
```bash
cd staff
npm install
npm start  # Port 3002
```

### Using Docker

```bash
docker-compose up --build
```

All services start on their respective ports.

### Test Account

After installation:
- Register a new account on the user frontend
- Use admin account: admin@takomamart.com / admin123
- Staff account: staff@takomamart.com / staff123

### Important Files

- **docs/README.md** - Complete feature documentation
- **docs/INSTALLATION.md** - Detailed setup guide
- **docs/DEPLOYMENT.md** - Production deployment
- **docs/TECHNICAL.md** - Technical architecture

### Support

- Email: support@takomamart.com
- Phone: (555) 123-4567

---

Happy selling! 🚀
