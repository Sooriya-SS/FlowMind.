import React from 'react'
import { FiCode } from 'react-icons/fi'

const CodeEditor = ({ code, setCode, language, setLanguage, onAnalyze, loading }) => {
  const sampleCodes = {
    javascript: `function fibonacci(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    let temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}`,
    python: `def factorial(n):
    if n <= 1:
        return 1
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result`
  }

  const loadSample = () => {
    setCode(sampleCodes[language])
  }

  return (
    <div className="h-full flex flex-col bg-dark-card rounded-lg border border-dark-border">
      <div className="flex items-center justify-between p-4 border-b border-dark-border">
        <div className="flex items-center gap-2">
          <FiCode className="text-blue-400" size={20} />
          <h2 className="text-lg font-semibold">Code Editor</h2>
        </div>
        <div className="flex gap-2">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="px-3 py-1.5 bg-dark-bg border border-dark-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
          </select>
          <button
            onClick={loadSample}
            className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-md text-sm transition-colors"
          >
            Load Sample
          </button>
        </div>
      </div>
      
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder={`Enter your ${language} code here...`}
        className="flex-1 p-4 bg-dark-bg text-dark-text font-mono text-sm resize-none focus:outline-none"
        spellCheck="false"
      />
      
      <div className="p-4 border-t border-dark-border">
        <button
          onClick={onAnalyze}
          disabled={loading || !code.trim()}
          className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-md font-medium transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            'Analyze Code'
          )}
        </button>
      </div>
    </div>
  )
}

export default CodeEditor
