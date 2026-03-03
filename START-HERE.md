# 🚀 START HERE - FlowMind Setup

**Welcome to FlowMind!** This is your starting point.

---

## ⚡ Quick Start (3 Steps)

### Step 1: Install Dependencies
```bash
npm run install-all
```
⏱️ Takes 2-3 minutes

### Step 2: Start Application
```bash
npm run dev
```
⏱️ Takes 10 seconds

### Step 3: Open Browser
```
http://localhost:3000
```

**Done!** 🎉

---

## 📖 What You'll See

### 1. Code Editor (Left)
- Text area for your code
- Language selector (JavaScript/Python)
- "Load Sample" button
- "Analyze Code" button

### 2. Flowchart (Right)
- Interactive visualization
- Pan and zoom
- Color-coded nodes
- MiniMap

### 3. Results (Bottom)
- Time complexity
- Detected issues
- Issue count

---

## 🎯 Try It Now

### Test 1: Load Sample
1. Click **"Load Sample"**
2. Click **"Analyze Code"**
3. Watch the flowchart appear!

### Test 2: Custom Code
1. Clear the editor
2. Type:
```javascript
function sum(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}
```
3. Click **"Analyze Code"**
4. See complexity: **O(n)**

---

## 📚 Documentation Guide

### For Users
1. **QUICKSTART.md** - Fast setup (you are here!)
2. **README.md** - Full features and usage
3. **FEATURES.md** - Complete feature list

### For Developers
1. **INSTALLATION.md** - Detailed setup
2. **ARCHITECTURE.md** - System design
3. **API-TESTING.md** - API documentation

### For Reference
1. **PROJECT-SUMMARY.md** - Complete overview
2. **test-samples/** - Example code

---

## 🔍 Verify Installation

### Check 1: Backend Running
Open: http://localhost:5000/health

Should see:
```json
{"status":"ok","message":"FlowMind API is running"}
```

### Check 2: Frontend Running
Open: http://localhost:3000

Should see: FlowMind interface

### Check 3: Analysis Works
1. Load sample code
2. Click analyze
3. See flowchart

---

## 🐛 Quick Troubleshooting

### Problem: "npm: command not found"
**Solution**: Install Node.js from https://nodejs.org/

### Problem: "Port already in use"
**Solution**: 
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Problem: "Cannot connect to server"
**Solution**: 
1. Check backend is running
2. Verify port 5000 is open
3. Check console for errors

---

## 📁 Project Structure

```
flowmind/
├── frontend/          → React app
│   ├── src/
│   │   ├── components/  → UI components
│   │   ├── pages/       → Main page
│   │   └── services/    → API calls
│   └── package.json
│
├── backend/           → Node.js API
│   ├── controllers/   → Request handlers
│   ├── routes/        → API routes
│   ├── utils/         → Parsers & analyzers
│   └── server.js
│
├── test-samples/      → Example code
├── README.md          → Main docs
└── package.json       → Root config
```

---

## 🎨 Features Overview

### What FlowMind Does
1. ✅ Parses your code (JS/Python)
2. ✅ Analyzes logic flow
3. ✅ Generates flowchart
4. ✅ Detects issues
5. ✅ Calculates complexity

### What You Get
- 📊 Visual flowchart
- 🔍 Issue detection
- ⚡ Complexity analysis
- 🎨 Modern UI
- 📱 Responsive design

---

## 🎓 Learning Path

### Beginner
1. Run the app
2. Try sample code
3. Analyze your own code
4. Read README.md

### Intermediate
1. Explore components
2. Understand API
3. Read ARCHITECTURE.md
4. Modify styles

### Advanced
1. Add new features
2. Support new languages
3. Enhance analysis
4. Deploy to production

---

## 🔧 Common Commands

### Development
```bash
npm run dev          # Start both servers
npm run server       # Backend only
npm run client       # Frontend only
```

### Installation
```bash
npm run install-all  # Install everything
npm install          # Root dependencies
cd frontend && npm install  # Frontend deps
```

### Production
```bash
cd frontend
npm run build        # Build frontend
npm run preview      # Preview build
```

---

## 📊 System Requirements

### Minimum
- Node.js v16+
- 250MB disk space
- 2GB RAM
- Modern browser

### Recommended
- Node.js v18+
- 500MB disk space
- 4GB RAM
- Chrome/Firefox/Edge

---

## 🎯 Next Steps

### Immediate
1. ✅ Install dependencies
2. ✅ Start application
3. ✅ Test with sample code
4. ✅ Explore features

### Soon
1. Read full documentation
2. Try different code samples
3. Understand the architecture
4. Customize the UI

### Later
1. Add new features
2. Support more languages
3. Deploy to production
4. Share with others

---

## 💡 Pro Tips

1. **Use Samples**: Click "Load Sample" for quick tests
2. **Check Console**: F12 for debugging
3. **Read Docs**: Comprehensive guides available
4. **Experiment**: Try different code patterns
5. **Customize**: Easy to modify and extend

---

## 🆘 Need Help?

### Quick Fixes
1. Restart servers
2. Clear browser cache
3. Check console errors
4. Verify installation

### Documentation
- QUICKSTART.md (this file)
- README.md (features)
- INSTALLATION.md (setup)
- API-TESTING.md (API)

### Debugging
1. Check backend logs
2. Check browser console
3. Verify ports are open
4. Test API directly

---

## ✅ Success Checklist

Before you start coding:
- [ ] Node.js installed
- [ ] Dependencies installed
- [ ] Backend running (port 5000)
- [ ] Frontend running (port 3000)
- [ ] Health check passes
- [ ] Sample code works
- [ ] Flowchart displays

---

## 🎉 You're Ready!

Everything is set up and ready to go!

**What to do now:**
1. Open http://localhost:3000
2. Click "Load Sample"
3. Click "Analyze Code"
4. Enjoy! 🚀

---

## 📞 Quick Reference

| What | Where | Port |
|------|-------|------|
| Frontend | http://localhost:3000 | 3000 |
| Backend | http://localhost:5000 | 5000 |
| Health | http://localhost:5000/health | 5000 |
| API | http://localhost:5000/api/analyze | 5000 |

---

**Happy Coding!** 🎨✨

For detailed information, see README.md
