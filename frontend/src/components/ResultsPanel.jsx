import React from 'react'
import { FiAlertTriangle, FiCheckCircle, FiActivity } from 'react-icons/fi'

const ResultsPanel = ({ issues, complexity }) => {
  if (!issues && !complexity) {
    return null
  }

  const getComplexityColor = (comp) => {
    if (comp.includes('O(1)')) return 'text-green-400'
    if (comp.includes('O(n)') && !comp.includes('²')) return 'text-blue-400'
    if (comp.includes('O(n²)')) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="bg-dark-card rounded-lg border border-dark-border p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Complexity Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-3">
            <FiActivity className="text-purple-400" size={20} />
            <h3 className="text-lg font-semibold">Time Complexity</h3>
          </div>
          <div className={`text-2xl font-bold ${getComplexityColor(complexity)}`}>
            {complexity || 'N/A'}
          </div>
        </div>

        {/* Issues Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-3">
            {issues && issues.length > 0 ? (
              <FiAlertTriangle className="text-yellow-400" size={20} />
            ) : (
              <FiCheckCircle className="text-green-400" size={20} />
            )}
            <h3 className="text-lg font-semibold">
              Detected Issues ({issues?.length || 0})
            </h3>
          </div>
          
          {issues && issues.length > 0 ? (
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {issues.map((issue, index) => (
                <div
                  key={index}
                  className="p-2 bg-yellow-900/20 border border-yellow-700/30 rounded text-sm"
                >
                  <span className="text-yellow-400">⚠</span> {issue}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-green-400 text-sm">No issues detected! ✓</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ResultsPanel
