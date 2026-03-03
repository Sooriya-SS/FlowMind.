# 📦 Installation Guide

Complete step-by-step installation instructions for FlowMind.

## ✅ Prerequisites

Before you begin, ensure you have:

- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher (comes with Node.js)
- **Git**: For cloning the repository (optional)

### Check Your Versions
```bash
node --version
npm --version
```

---

## 🚀 Installation Methods

### Method 1: Quick Install (Recommended)

```bash
# Step 1: Navigate to project directory
cd flowmind

# Step 2: Install all dependencies (root + frontend)
npm run install-all

# Step 3: Start the application
npm run dev
```

**That's it!** Open http://localhost:3000 in your browser.

---

### Method 2: Manual Install

```bash
# Step 1: Install root dependencies
npm install

# Step 2: Install frontend dependencies
cd frontend
npm install
cd ..

# Step 3: Start backend
npm run server

# Step 4: In a new terminal, start frontend
npm run client
```

---

## 📋 Detailed Installation Steps

### Step 1: Install Root Dependencies

```bash
npm install
```

**Installs:**
- express (^4.18.2)
- cors (^2.8.5)
- acorn (^8.11.3)
- acorn-walk (^8.3.2)
- nodemon (^3.0.2) - dev
- concurrently (^8.2.2) - dev

**Expected Output:**
```
added 150 packages in 15s
```

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
```

**Installs:**
- react (^18.2.0)
- react-dom (^18.2.0)
- reactflow (^11.10.4)
- axios (^1.6.5)
- react-icons (^5.0.1)
- vite (^5.0.11) - dev
- tailwindcss (^3.4.1) - dev
- autoprefixer (^10.4.17) - dev
- postcss (^8.4.33) - dev

**Expected Output:**
```
added 300 packages in 30s
```

---

## 🔍 Verify Installation

### Check Backend
```bash
# Start backend
npm run server

# Should see:
# 🚀 FlowMind backend running on http://localhost:5000
# 📊 API endpoint: http://localhost:5000/api/analyze
```

### Check Frontend
```bash
# In new terminal
cd frontend
npm run dev

# Should see:
# VITE v5.0.11  ready in 500 ms
# ➜  Local:   http://localhost:3000/
```

### Test API
```bash
curl http://localhost:5000/health

# Should return:
# {"status":"ok","message":"FlowMind API is running"}
```

---

## 🐛 Troubleshooting

### Issue 1: "npm: command not found"

**Solution:** Install Node.js from https://nodejs.org/

### Issue 2: "Port 5000 already in use"

**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9
```

Or change port in `backend/server.js`:
```javascript
const PORT = process.env.PORT || 5001
```

### Issue 3: "Port 3000 already in use"

**Solution:** Change port in `frontend/vite.config.js`:
```javascript
server: {
  port: 3001
}
```

### Issue 4: "Cannot find module 'express'"

**Solution:** Reinstall dependencies:
```bash
rm -rf node_modules
npm install
```

### Issue 5: Frontend can't connect to backend

**Solution:**
1. Verify backend is running on port 5000
2. Check `frontend/src/services/api.js` has correct URL
3. Ensure CORS is enabled in `backend/server.js`

### Issue 6: "EACCES: permission denied"

**Solution:**
```bash
# Linux/Mac - fix npm permissions
sudo chown -R $USER:$GROUP ~/.npm
sudo chown -R $USER:$GROUP ~/.config
```

---

## 🔧 Configuration

### Environment Variables (Optional)

Create `.env` in root:
```env
PORT=5000
NODE_ENV=development
```

Create `.env` in frontend:
```env
VITE_API_URL=http://localhost:5000/api
```

Update `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
```

---

## 📦 Package Scripts

### Root package.json
```json
{
  "dev": "concurrently \"npm run server\" \"npm run client\"",
  "server": "nodemon backend/server.js",
  "client": "cd frontend && npm run dev",
  "install-all": "npm install && cd frontend && npm install"
}
```

### Frontend package.json
```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```

---

## 🏗️ Build for Production

### Build Frontend
```bash
cd frontend
npm run build
```

Output: `frontend/dist/`

### Serve Production Build
```bash
cd frontend
npm run preview
```

### Deploy Backend
```bash
# Set environment
export NODE_ENV=production

# Start server
node backend/server.js
```

---

## 📊 Disk Space Requirements

- **Root dependencies**: ~50 MB
- **Frontend dependencies**: ~200 MB
- **Total**: ~250 MB

---

## ⏱️ Installation Time

- **Fast internet**: 2-3 minutes
- **Slow internet**: 5-10 minutes

---

## 🔄 Update Dependencies

```bash
# Check for updates
npm outdated

# Update all
npm update

# Update frontend
cd frontend
npm update
```

---

## 🧹 Clean Installation

```bash
# Remove all dependencies
rm -rf node_modules
rm -rf frontend/node_modules

# Remove lock files
rm package-lock.json
rm frontend/package-lock.json

# Reinstall
npm run install-all
```

---

## ✅ Post-Installation Checklist

- [ ] Node.js v16+ installed
- [ ] Root dependencies installed
- [ ] Frontend dependencies installed
- [ ] Backend starts on port 5000
- [ ] Frontend starts on port 3000
- [ ] Health check returns OK
- [ ] Can analyze sample code
- [ ] Flowchart displays correctly

---

## 🎉 Success!

If all checks pass, you're ready to use FlowMind!

Next steps:
1. Read [QUICKSTART.md](QUICKSTART.md) for usage guide
2. Check [README.md](README.md) for features
3. Explore [API-TESTING.md](API-TESTING.md) for API docs

---

## 📞 Need Help?

- Check console for errors (F12 in browser)
- Review [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- Verify all prerequisites are met
- Try clean installation

---

Happy Coding! 🚀
