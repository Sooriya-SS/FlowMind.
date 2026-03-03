# FlowMind - Visual Code-to-Logic Analyzer

A production-level web application that analyzes source code (JavaScript/Python), generates interactive flowcharts, and detects logical issues using AST parsing.

## 🎯 Features

- **Code Analysis**: Parse JavaScript and Python code using AST
- **Interactive Flowcharts**: Visual representation using React Flow
- **Issue Detection**: Identify infinite loops, unused variables, and deep nesting
- **Complexity Analysis**: Calculate time complexity (O(1), O(n), O(n²), etc.)
- **Modern UI**: Dark theme with smooth animations
- **Sample Code**: Pre-loaded examples for quick testing

## 🛠️ Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS for styling
- React Flow for flowchart visualization
- Axios for API communication
- React Icons

### Backend
- Node.js with Express
- Acorn for JavaScript AST parsing
- Custom Python parser
- CORS enabled

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Step 1: Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

Or use the convenience script:
```bash
npm run install-all
```

## 🚀 Running the Application

### Option 1: Run Both (Recommended)
```bash
npm run dev
```
This starts both backend (port 5000) and frontend (port 3000) concurrently.

### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

## 🌐 Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

## 📖 Usage

1. **Select Language**: Choose JavaScript or Python from the dropdown
2. **Enter Code**: Type or paste your code in the editor
3. **Load Sample**: Click "Load Sample" for example code
4. **Analyze**: Click "Analyze Code" button
5. **View Results**:
   - Left panel: Your code
   - Right panel: Interactive flowchart
   - Bottom panel: Issues and complexity

## 🧪 Sample Test Code

### JavaScript Example
```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    let temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}
```

### Python Example
```python
def factorial(n):
    if n <= 1:
        return 1
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result
```

## 📁 Project Structure

```
flowmind/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CodeEditor.jsx
│   │   │   ├── FlowChart.jsx
│   │   │   └── ResultsPanel.jsx
│   │   ├── pages/
│   │   │   └── MainPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── backend/
│   ├── controllers/
│   │   └── analyzeController.js
│   ├── routes/
│   │   └── analyzeRoutes.js
│   ├── utils/
│   │   ├── parser.js
│   │   ├── pythonParser.js
│   │   ├── analyzer.js
│   │   └── flowchartGenerator.js
│   └── server.js
├── package.json
└── README.md
```

## 🔌 API Documentation

### POST /api/analyze

Analyze code and generate flowchart data.

**Request:**
```json
{
  "code": "function test() { return 1; }",
  "language": "javascript"
}
```

**Response:**
```json
{
  "nodes": [
    {
      "id": "node-0",
      "type": "default",
      "data": { "label": "Start" },
      "position": { "x": 250, "y": 0 },
      "style": { ... }
    }
  ],
  "edges": [
    {
      "id": "edge-0",
      "source": "node-0",
      "target": "node-1",
      "type": "smoothstep"
    }
  ],
  "issues": [
    "Unused variable 'x' at line 2"
  ],
  "complexity": "O(n)"
}
```

## 🎨 Features Breakdown

### 1. Code Input UI
- Syntax-highlighted text editor
- Language selector (JavaScript/Python)
- Sample code loader
- Analyze button with loading state

### 2. AST Parsing Engine
- JavaScript: Acorn parser with full ES2022 support
- Python: Regex-based parser (can be enhanced with python-shell)
- Extracts: functions, loops, conditions, variables

### 3. Logic Extraction
- Converts AST into structured steps
- Identifies control flow patterns
- Tracks variable declarations and usage

### 4. Flowchart Generator
- Converts logic steps into React Flow format
- Node types: Start, End, Process, Decision
- Smooth animated edges
- Interactive pan and zoom

### 5. Error Detection
- Infinite loop detection (while loops)
- Unused variable detection
- Deep nesting warnings (>3 levels)

### 6. Complexity Indicator
- O(1): Constant time
- O(n): Single loop
- O(n²): Nested loops
- O(n³)+: Deep nesting

## 🔧 Customization

### Add New Language Support
1. Create parser in `backend/utils/`
2. Update `analyzeController.js`
3. Add language option in frontend

### Modify Flowchart Styles
Edit `frontend/src/components/FlowChart.jsx` node styles

### Add More Issue Detections
Extend `backend/utils/analyzer.js` with new checks

## 🐛 Troubleshooting

**Backend won't start:**
- Check if port 5000 is available
- Verify Node.js version (v16+)

**Frontend can't connect:**
- Ensure backend is running
- Check CORS settings in `backend/server.js`

**Parsing errors:**
- Verify code syntax is valid
- Check language selection matches code

## 📝 Future Enhancements

- [ ] Download flowchart as PNG/SVG
- [ ] More language support (Java, C++, Go)
- [ ] Advanced complexity analysis
- [ ] Code optimization suggestions
- [ ] Export analysis reports
- [ ] Real-time collaboration
- [ ] VS Code extension

## 📄 License

MIT License - feel free to use for learning and production!

## 👨‍💻 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using React, Node.js, and React Flow
