import React, { useState } from 'react'
import CodeEditor from '../components/CodeEditor'
import FlowChart from '../components/FlowChart'
import ResultsPanel from '../components/ResultsPanel'
import { analyzeCode } from '../services/api'
import { FiZap } from 'react-icons/fi'

const MainPage = () => {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('javascript')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleAnalyze = async () => {
    if (!code.trim()) return

    setLoading(true)
    setError(null)

    try {
      const data = await analyzeCode(code, language)
      setResult(data)
    } catch (err) {
      setError(err.message || 'Failed to analyze code')
      console.error('Analysis error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="bg-dark-card border-b border-dark-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <FiZap className="text-blue-400" size={32} />
            <div>
              <h1 className="text-2xl font-bold text-white">FlowMind</h1>
              <p className="text-sm text-gray-400">Visual Code-to-Logic Analyzer</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {error && (
          <div className="mb-4 p-4 bg-red-900/20 border border-red-700/30 rounded-lg text-red-400">
            <strong>Error:</strong> {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left: Code Editor */}
          <div className="h-[500px]">
            <CodeEditor
              code={code}
              setCode={setCode}
              language={language}
              setLanguage={setLanguage}
              onAnalyze={handleAnalyze}
              loading={loading}
            />
          </div>

          {/* Right: Flowchart */}
          <div className="h-[500px]">
            <FlowChart
              nodes={result?.nodes || []}
              edges={result?.edges || []}
            />
          </div>
        </div>

        {/* Bottom: Results */}
        {result && (
          <ResultsPanel
            issues={result.issues}
            complexity={result.complexity}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 text-center text-gray-500 text-sm border-t border-dark-border">
        <p>FlowMind v1.0 - Built with React, Node.js & React Flow</p>
      </footer>
    </div>
  )
}

export default MainPage
