# 🔄 FlowMind Workflow

Visual guide to how FlowMind processes code.

---

## 📊 Complete Workflow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         USER                                 │
│                           │                                  │
│                           ▼                                  │
│              ┌────────────────────────┐                     │
│              │   1. Enter Code        │                     │
│              │   2. Select Language   │                     │
│              │   3. Click Analyze     │                     │
│              └────────────┬───────────┘                     │
└───────────────────────────┼──────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                          │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              CodeEditor Component                     │  │
│  │  • Captures user input                               │  │
│  │  • Validates non-empty                               │  │
│  │  • Shows loading state                               │  │
│  └────────────────────┬─────────────────────────────────┘  │
│                       │                                     │
│                       ▼                                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              API Service (api.js)                     │  │
│  │  • POST /api/analyze                                 │  │
│  │  • Send: { code, language }                          │  │
│  │  • Handle errors                                     │  │
│  └────────────────────┬─────────────────────────────────┘  │
└────────────────────────┼──────────────────────────────────┘
                         │ HTTP Request
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  BACKEND (Node.js/Express)                   │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         analyzeController.js                          │  │
│  │  1. Validate input                                   │  │
│  │  2. Route to parser                                  │  │
│  │  3. Orchestrate analysis                             │  │
│  └────────┬─────────────────────────────────┬───────────┘  │
│           │                                 │               │
│           ▼                                 ▼               │
│  ┌─────────────────┐              ┌─────────────────┐     │
│  │  parser.js      │              │ pythonParser.js │     │
│  │  (JavaScript)   │              │  (Python)       │     │
│  │                 │              │                 │     │
│  │  • Acorn parse  │              │  • Regex match  │     │
│  │  • AST walk     │              │  • Line parse   │     │
│  │  • Extract:     │              │  • Extract:     │     │
│  │    - Functions  │              │    - Functions  │     │
│  │    - Variables  │              │    - Variables  │     │
│  │    - Loops      │              │    - Loops      │     │
│  │    - Conditions │              │    - Conditions │     │
│  └────────┬────────┘              └────────┬────────┘     │
│           │                                 │               │
│           └────────────┬────────────────────┘               │
│                        │                                    │
│                        ▼                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              analyzer.js                              │  │
│  │  • Convert AST to logic steps                        │  │
│  │  • Calculate complexity:                             │  │
│  │    - Count loops                                     │  │
│  │    - Detect nesting                                  │  │
│  │    - Assign O(n) notation                            │  │
│  │  • Detect issues:                                    │  │
│  │    - Unused variables                                │  │
│  │    - Infinite loops                                  │  │
│  │    - Deep nesting                                    │  │
│  │  • Output: { steps, issues, complexity }            │  │
│  └────────────────────┬─────────────────────────────────┘  │
│                       │                                     │
│                       ▼                                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         flowchartGenerator.js                         │  │
│  │  • Convert steps to React Flow format                │  │
│  │  • Create nodes:                                     │  │
│  │    - Start (green circle)                            │  │
│  │    - End (red circle)                                │  │
│  │    - Process (blue rectangle)                        │  │
│  │    - Decision (orange diamond)                       │  │
│  │  • Create edges:                                     │  │
│  │    - Connect nodes                                   │  │
│  │    - Add animations                                  │  │
│  │  • Calculate positions                               │  │
│  │  • Output: { nodes, edges }                          │  │
│  └────────────────────┬─────────────────────────────────┘  │
│                       │                                     │
│                       ▼                                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              JSON Response                            │  │
│  │  {                                                   │  │
│  │    nodes: [...],                                     │  │
│  │    edges: [...],                                     │  │
│  │    issues: [...],                                    │  │
│  │    complexity: "O(n)"                                │  │
│  │  }                                                   │  │
│  └────────────────────┬─────────────────────────────────┘  │
└────────────────────────┼──────────────────────────────────┘
                         │ HTTP Response
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                          │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              MainPage Component                       │  │
│  │  • Receive response                                  │  │
│  │  • Update state                                      │  │
│  │  • Trigger re-render                                 │  │
│  └────────┬─────────────────────────────────┬───────────┘  │
│           │                                 │               │
│           ▼                                 ▼               │
│  ┌─────────────────┐              ┌─────────────────┐     │
│  │  FlowChart      │              │  ResultsPanel   │     │
│  │  Component      │              │  Component      │     │
│  │                 │              │                 │     │
│  │  • Render nodes │              │  • Show issues  │     │
│  │  • Render edges │              │  • Show complex │     │
│  │  • Enable pan   │              │  • Color code   │     │
│  │  • Enable zoom  │              │  • Format list  │     │
│  │  • Show minimap │              │                 │     │
│  └─────────────────┘              └─────────────────┘     │
│                                                              │
└─────────────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                         USER                                 │
│                                                              │
│              ┌────────────────────────┐                     │
│              │   Views Results:       │                     │
│              │   • Flowchart          │                     │
│              │   • Issues             │                     │
│              │   • Complexity         │                     │
│              └────────────────────────┘                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔍 Detailed Step-by-Step

### Step 1: User Input
```
User Action:
├── Types code in editor
├── Selects language (JS/Python)
└── Clicks "Analyze Code"

Frontend Action:
├── Validates code is not empty
├── Shows loading spinner
└── Calls API service
```

### Step 2: API Request
```
API Service:
├── Prepares POST request
├── Sets headers (Content-Type: application/json)
├── Sends body: { code, language }
└── Waits for response

Network:
├── HTTP POST to localhost:5000/api/analyze
└── Carries JSON payload
```

### Step 3: Backend Receives
```
Express Server:
├── CORS middleware (allow origin)
├── JSON parser (parse body)
├── Route to /api/analyze
└── Call analyzeController

Controller:
├── Extract { code, language } from req.body
├── Validate inputs
├── Route to appropriate parser
└── Handle errors
```

### Step 4: Code Parsing
```
JavaScript Path:
├── parser.js
├── Acorn.parse(code)
├── Walk AST tree
└── Extract constructs

Python Path:
├── pythonParser.js
├── Split into lines
├── Regex matching
└── Extract constructs

Output:
{
  functions: [{ name, params, line }],
  variables: [{ name, line, used }],
  loops: [{ type, line, nested }],
  conditions: [{ type, line, hasElse }]
}
```

### Step 5: Logic Analysis
```
Analyzer:
├── Convert AST to steps
│   ├── Start node
│   ├── Function nodes
│   ├── Variable nodes
│   ├── Loop nodes
│   ├── Condition nodes
│   └── End node
│
├── Calculate complexity
│   ├── Count loops
│   ├── Detect nesting
│   └── Assign O(n) notation
│
└── Detect issues
    ├── Check unused variables
    ├── Warn about while loops
    └── Flag deep nesting

Output:
{
  steps: [{ type, label }],
  issues: ["message"],
  complexity: "O(n)"
}
```

### Step 6: Flowchart Generation
```
Generator:
├── Initialize arrays
│   ├── nodes = []
│   └── edges = []
│
├── For each step:
│   ├── Create node
│   │   ├── Assign ID
│   │   ├── Set type
│   │   ├── Set label
│   │   ├── Calculate position
│   │   └── Apply style
│   │
│   └── Create edge
│       ├── Connect to next
│       ├── Set type (smoothstep)
│       ├── Add animation
│       └── Apply style
│
└── Return { nodes, edges }

Node Styles:
├── Start: green circle
├── End: red circle
├── Process: blue rectangle
└── Decision: orange diamond
```

### Step 7: Response Sent
```
Controller:
├── Combine results
│   ├── nodes
│   ├── edges
│   ├── issues
│   └── complexity
│
├── Format as JSON
└── Send response (200 OK)

Network:
└── HTTP response to frontend
```

### Step 8: Frontend Updates
```
API Service:
├── Receive response
├── Parse JSON
└── Return data

MainPage:
├── Update state
│   ├── setResult(data)
│   └── setLoading(false)
│
└── Trigger re-render

Components:
├── FlowChart receives nodes & edges
└── ResultsPanel receives issues & complexity
```

### Step 9: Visualization
```
FlowChart:
├── React Flow initialization
├── Render nodes
│   ├── Position on canvas
│   ├── Apply styles
│   └── Add labels
│
├── Render edges
│   ├── Connect nodes
│   ├── Apply animations
│   └── Style lines
│
└── Enable interactions
    ├── Pan
    ├── Zoom
    └── MiniMap

ResultsPanel:
├── Display complexity
│   ├── Color code
│   └── Large text
│
└── List issues
    ├── Icons
    ├── Messages
    └── Scrollable
```

---

## ⏱️ Timing Breakdown

```
Total Time: ~500ms

User Input:        0ms
API Request:      10ms
Network:          20ms
Backend Receive:   5ms
Code Parsing:     50ms
Logic Analysis:   30ms
Flowchart Gen:    20ms
Response Send:     5ms
Network Return:   20ms
Frontend Update:  10ms
React Render:    100ms
Flow Render:     200ms
Complete:        500ms
```

---

## 🔄 Data Transformation

### Input
```javascript
function sum(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}
```

### After Parsing
```javascript
{
  functions: [
    { name: "sum", params: ["arr"], line: 1 }
  ],
  variables: [
    { name: "total", line: 2, used: true },
    { name: "i", line: 3, used: true }
  ],
  loops: [
    { type: "for", line: 3, nested: false }
  ],
  conditions: []
}
```

### After Analysis
```javascript
{
  steps: [
    { type: "start", label: "Start" },
    { type: "process", label: "Function: sum(arr)" },
    { type: "process", label: "Declare: total" },
    { type: "process", label: "FOR loop" },
    { type: "decision", label: "Loop condition?" },
    { type: "process", label: "Return result" },
    { type: "end", label: "End" }
  ],
  issues: [],
  complexity: "O(n)"
}
```

### After Generation
```javascript
{
  nodes: [
    {
      id: "node-0",
      type: "default",
      data: { label: "Start" },
      position: { x: 250, y: 0 },
      style: { background: "#10b981", ... }
    },
    // ... more nodes
  ],
  edges: [
    {
      id: "edge-0",
      source: "node-0",
      target: "node-1",
      type: "smoothstep",
      animated: false,
      style: { stroke: "#64748b", ... }
    },
    // ... more edges
  ],
  issues: [],
  complexity: "O(n)"
}
```

---

## 🎯 Key Takeaways

1. **Modular Pipeline**: Each step has clear responsibility
2. **Data Transformation**: Code → AST → Steps → Flowchart
3. **Error Handling**: Try-catch at every level
4. **Fast Processing**: <500ms total time
5. **Clear Separation**: Frontend ↔ Backend via REST API

---

This workflow ensures reliable, fast, and accurate code analysis! 🚀
