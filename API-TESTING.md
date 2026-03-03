# 🧪 API Testing Guide

Test the FlowMind API endpoints directly.

## 🔌 Base URL
```
http://localhost:5000
```

## 📍 Endpoints

### 1. Health Check
**GET** `/health`

**Response:**
```json
{
  "status": "ok",
  "message": "FlowMind API is running"
}
```

**Test with curl:**
```bash
curl http://localhost:5000/health
```

---

### 2. Analyze Code
**POST** `/api/analyze`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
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
      "type": "smoothstep",
      "animated": false,
      "style": { "stroke": "#64748b", "strokeWidth": 2 }
    }
  ],
  "issues": [],
  "complexity": "O(1)"
}
```

---

## 🧪 Test Cases

### Test 1: Simple JavaScript Function
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "function greet(name) { return \"Hello, \" + name; }",
    "language": "javascript"
  }'
```

### Test 2: Loop Detection (O(n))
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "function sum(arr) { let total = 0; for (let i = 0; i < arr.length; i++) { total += arr[i]; } return total; }",
    "language": "javascript"
  }'
```

### Test 3: Nested Loops (O(n²))
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "function bubble(arr) { for (let i = 0; i < arr.length; i++) { for (let j = 0; j < arr.length - 1; j++) { if (arr[j] > arr[j+1]) { let t = arr[j]; arr[j] = arr[j+1]; arr[j+1] = t; } } } }",
    "language": "javascript"
  }'
```

### Test 4: Python Code
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "def factorial(n):\n    if n <= 1:\n        return 1\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result",
    "language": "python"
  }'
```

### Test 5: Error Handling - Empty Code
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "",
    "language": "javascript"
  }'
```

**Expected Response:**
```json
{
  "error": "Code is required"
}
```

### Test 6: Error Handling - Invalid Language
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "test",
    "language": "java"
  }'
```

**Expected Response:**
```json
{
  "error": "Invalid language. Use \"javascript\" or \"python\""
}
```

### Test 7: Syntax Error Detection
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "function test( { return 1; }",
    "language": "javascript"
  }'
```

**Expected Response:**
```json
{
  "error": "Syntax error in code",
  "details": "..."
}
```

---

## 🔍 Response Fields Explained

### nodes
Array of flowchart nodes with:
- `id`: Unique identifier
- `type`: Node type (default, start, end)
- `data.label`: Display text
- `position`: { x, y } coordinates
- `style`: CSS styling object

### edges
Array of connections with:
- `id`: Unique identifier
- `source`: Source node ID
- `target`: Target node ID
- `type`: Edge type (smoothstep, straight, etc.)
- `animated`: Boolean for animation
- `style`: CSS styling object

### issues
Array of detected problems:
- Unused variables
- Potential infinite loops
- Deep nesting warnings

### complexity
Time complexity string:
- `O(1)`: Constant
- `O(n)`: Linear
- `O(n²)`: Quadratic
- `O(n³)`: Cubic

---

## 🛠️ Testing with Postman

1. Create new POST request
2. URL: `http://localhost:5000/api/analyze`
3. Headers: `Content-Type: application/json`
4. Body (raw JSON):
```json
{
  "code": "function test() { return 1; }",
  "language": "javascript"
}
```
5. Send request

---

## 🐛 Common Issues

### CORS Error
- Ensure backend has CORS enabled
- Check `backend/server.js` has `app.use(cors())`

### Connection Refused
- Backend not running
- Start with: `npm run server`

### 500 Internal Server Error
- Check backend console for errors
- Verify code syntax is valid

---

## 📊 Performance Testing

Test with large code samples:

```bash
# Generate large code sample
node -e "
const code = 'function test() {' + 
  Array(100).fill('let x = 1;').join('\\n') + 
  '}';
console.log(JSON.stringify({ code, language: 'javascript' }));
" | curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d @-
```

---

## ✅ Expected Behavior

- ✅ Valid code → 200 OK with nodes, edges, issues, complexity
- ✅ Empty code → 400 Bad Request
- ✅ Invalid language → 400 Bad Request
- ✅ Syntax error → 400 Bad Request with details
- ✅ Server error → 500 Internal Server Error

---

Happy Testing! 🧪
