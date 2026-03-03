# 🚀 FlowMind - Quick Start Guide

Get up and running in 3 minutes!

## ⚡ Fast Setup

### 1. Install Everything
```bash
npm run install-all
```

### 2. Start the Application
```bash
npm run dev
```

### 3. Open Browser
Navigate to: **http://localhost:3000**

That's it! 🎉

---

## 📝 First Test

1. Click **"Load Sample"** button
2. Click **"Analyze Code"** button
3. Watch the magic happen! ✨

You'll see:
- ✅ Interactive flowchart on the right
- ✅ Code complexity analysis
- ✅ Detected issues (if any)

---

## 🎯 Try These Examples

### Example 1: Simple Loop (O(n))
```javascript
function sum(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}
```

### Example 2: Nested Loop (O(n²))
```javascript
function findPairs(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      console.log(arr[i], arr[j]);
    }
  }
}
```

### Example 3: Python Factorial
```python
def factorial(n):
    if n <= 1:
        return 1
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result
```

---

## 🔧 Troubleshooting

### Port Already in Use?
```bash
# Kill process on port 5000 (backend)
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -ti:5000 | xargs kill -9
```

### Backend Not Connecting?
1. Check backend is running: http://localhost:5000/health
2. Should see: `{"status":"ok","message":"FlowMind API is running"}`

### Frontend Issues?
```bash
cd frontend
npm install
npm run dev
```

---

## 🎨 Features to Explore

- ✅ Switch between JavaScript and Python
- ✅ Load sample code templates
- ✅ Pan and zoom the flowchart
- ✅ View complexity analysis
- ✅ Check for code issues
- ✅ Interactive node visualization

---

## 📚 Next Steps

- Read full [README.md](README.md) for detailed documentation
- Check [test-samples/](test-samples/) for more examples
- Customize the UI in `frontend/src/components/`
- Add new features in `backend/utils/`

---

## 💡 Pro Tips

1. **Dark Theme**: Already enabled by default!
2. **Responsive**: Works on mobile and desktop
3. **Real-time**: Instant analysis on button click
4. **Extensible**: Easy to add new languages

---

## 🆘 Need Help?

- Check the console for errors (F12)
- Verify both servers are running
- Ensure Node.js v16+ is installed

---

Happy Coding! 🎉
