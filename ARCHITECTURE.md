# 🏗️ FlowMind Architecture

Detailed technical architecture and design decisions.

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Frontend (React)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ CodeEditor   │  │  FlowChart   │  │ResultsPanel  │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│         │                  │                  │          │
│         └──────────────────┴──────────────────┘          │
│                          │                               │
│                    ┌─────▼─────┐                        │
│                    │  API.js   │                        │
│                    └─────┬─────┘                        │
└──────────────────────────┼──────────────────────────────┘
                           │ HTTP/REST
                           │
┌──────────────────────────▼──────────────────────────────┐
│                  Backend (Node.js/Express)               │
│  ┌──────────────────────────────────────────────────┐  │
│  │              analyzeController.js                 │  │
│  └────────┬─────────────────────────────────┬────────┘  │
│           │                                 │            │
│  ┌────────▼────────┐              ┌────────▼────────┐  │
│  │   parser.js     │              │ pythonParser.js │  │
│  │   (Acorn AST)   │              │  (Regex-based)  │  │
│  └────────┬────────┘              └────────┬────────┘  │
│           │                                 │            │
│           └────────────┬────────────────────┘            │
│                        │                                 │
│               ┌────────▼────────┐                       │
│               │  analyzer.js    │                       │
│               │ (Logic Analysis)│                       │
│               └────────┬────────┘                       │
│                        │                                 │
│            ┌───────────▼───────────┐                    │
│            │ flowchartGenerator.js │                    │
│            │  (React Flow Format)  │                    │
│            └───────────────────────┘                    │
└─────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow

### 1. User Input → Analysis
```
User enters code
    ↓
CodeEditor component
    ↓
API call (POST /api/analyze)
    ↓
analyzeController receives request
    ↓
Language-specific parser (JS/Python)
    ↓
AST extraction
    ↓
Logic analyzer
    ↓
Flowchart generator
    ↓
JSON response
    ↓
Frontend updates UI
```

### 2. AST Processing Pipeline
```
Source Code
    ↓
Parser (Acorn/Custom)
    ↓
AST Tree
    ↓
Extract: {
  functions: [],
  variables: [],
  loops: [],
  conditions: []
}
    ↓
Analyze: {
  steps: [],
  issues: [],
  complexity: "O(n)"
}
    ↓
Generate: {
  nodes: [],
  edges: []
}
```

---

## 🧩 Component Breakdown

### Frontend Components

#### 1. MainPage.jsx
**Purpose**: Main container and state management

**State:**
- `code`: Current code input
- `language`: Selected language
- `loading`: Analysis in progress
- `result`: Analysis results
- `error`: Error messages

**Responsibilities:**
- Coordinate child components
- Handle API calls
- Manage global state

#### 2. CodeEditor.jsx
**Purpose**: Code input interface

**Props:**
- `code`, `setCode`: Code state
- `language`, `setLanguage`: Language state
- `onAnalyze`: Analysis trigger
- `loading`: Loading state

**Features:**
- Textarea with monospace font
- Language selector
- Sample code loader
- Analyze button

#### 3. FlowChart.jsx
**Purpose**: Visualize code flow

**Props:**
- `nodes`: Array of flowchart nodes
- `edges`: Array of connections

**Features:**
- React Flow integration
- Pan and zoom
- MiniMap
- Controls
- Download button (placeholder)

#### 4. ResultsPanel.jsx
**Purpose**: Display analysis results

**Props:**
- `issues`: Detected problems
- `complexity`: Time complexity

**Features:**
- Complexity indicator with color coding
- Issues list with icons
- Responsive grid layout

---

### Backend Modules

#### 1. server.js
**Purpose**: Express server setup

**Features:**
- CORS enabled
- JSON body parser
- Route mounting
- Error handling
- Health check endpoint

#### 2. analyzeController.js
**Purpose**: Request handling and orchestration

**Flow:**
1. Validate input
2. Route to appropriate parser
3. Analyze logic
4. Generate flowchart
5. Return JSON response

#### 3. parser.js (JavaScript)
**Purpose**: Parse JavaScript using Acorn

**Process:**
- Parse code to AST
- Walk AST tree
- Extract constructs:
  - Functions
  - Variables
  - Loops (for, while)
  - Conditions (if/else)

**Library**: Acorn + acorn-walk

#### 4. pythonParser.js
**Purpose**: Parse Python code

**Process:**
- Line-by-line regex matching
- Extract patterns:
  - `def function_name(...)`
  - `variable = value`
  - `for ... in ...`
  - `while ...`
  - `if ...`

**Note**: Simplified implementation. Production should use Python's `ast` module via child_process.

#### 5. analyzer.js
**Purpose**: Logic analysis and issue detection

**Analysis:**
- Convert AST to logic steps
- Calculate complexity:
  - No loops: O(1)
  - Single loop: O(n)
  - Nested loops: O(n²), O(n³), etc.
- Detect issues:
  - Unused variables
  - Potential infinite loops
  - Deep nesting (>3 levels)

#### 6. flowchartGenerator.js
**Purpose**: Convert logic to React Flow format

**Output:**
- Nodes with positions and styles
- Edges with connections
- Node types:
  - Start (green circle)
  - End (red circle)
  - Process (blue rectangle)
  - Decision (orange diamond)

---

## 🎨 Styling Architecture

### Tailwind CSS Configuration
```javascript
theme: {
  extend: {
    colors: {
      dark: {
        bg: '#0f172a',      // Background
        card: '#1e293b',    // Cards
        border: '#334155',  // Borders
        text: '#e2e8f0'     // Text
      }
    }
  }
}
```

### Component Styling Pattern
- Dark theme by default
- Consistent spacing (p-4, gap-4)
- Rounded corners (rounded-lg)
- Hover states for interactivity
- Smooth transitions

---

## 🔐 Security Considerations

### Input Validation
- Code length limits (10MB)
- Language whitelist
- Syntax validation before processing

### Error Handling
- Try-catch blocks in all async operations
- Detailed error messages for debugging
- Generic errors for production

### CORS
- Enabled for development
- Should be restricted in production

---

## 📊 Performance Optimizations

### Frontend
- React.memo for components (future)
- Debounced analysis (future)
- Code splitting with lazy loading (future)

### Backend
- Efficient AST walking
- Minimal data transfer
- Response caching (future)

---

## 🧪 Testing Strategy

### Unit Tests (Future)
- Parser functions
- Analyzer logic
- Flowchart generation

### Integration Tests (Future)
- API endpoints
- Full analysis pipeline

### E2E Tests (Future)
- User workflows
- UI interactions

---

## 🚀 Deployment Architecture

### Development
```
Frontend: localhost:3000 (Vite dev server)
Backend: localhost:5000 (Node.js)
```

### Production (Recommended)
```
Frontend: Static hosting (Vercel, Netlify)
Backend: Node.js server (Heroku, Railway, AWS)
Database: None required (stateless)
```

---

## 📈 Scalability Considerations

### Current Limitations
- Synchronous processing
- No caching
- Single-threaded

### Future Improvements
- Queue system for large files
- Redis caching for common patterns
- Worker threads for parsing
- Rate limiting
- Authentication

---

## 🔧 Extension Points

### Add New Language
1. Create parser in `backend/utils/`
2. Update controller routing
3. Add language option in frontend

### Add New Analysis
1. Extend `analyzer.js`
2. Add new issue types
3. Update ResultsPanel UI

### Add New Node Types
1. Define in `flowchartGenerator.js`
2. Add styles in `FlowChart.jsx`
3. Update analyzer to generate new types

---

## 📚 Technology Decisions

### Why React Flow?
- Built for flowcharts
- Interactive out of the box
- Good performance
- Active community

### Why Acorn?
- Fast and lightweight
- Full ES2022 support
- Extensible
- Well-maintained

### Why Tailwind?
- Rapid development
- Consistent design
- Small bundle size
- Easy customization

### Why Express?
- Simple and minimal
- Large ecosystem
- Easy to understand
- Perfect for REST APIs

---

## 🎯 Design Principles

1. **Modularity**: Each component has single responsibility
2. **Extensibility**: Easy to add new features
3. **Simplicity**: Clean, readable code
4. **Performance**: Efficient algorithms
5. **User Experience**: Smooth, intuitive interface

---

Built with careful consideration for maintainability and scalability! 🏗️
