import React, { useCallback } from 'react'
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  useNodesState,
  useEdgesState
} from 'reactflow'
import 'reactflow/dist/style.css'
import { FiDownload } from 'react-icons/fi'

const nodeTypes = {
  start: { style: { background: '#10b981', color: 'white', borderRadius: '50%', padding: '20px' } },
  end: { style: { background: '#ef4444', color: 'white', borderRadius: '50%', padding: '20px' } },
  process: { style: { background: '#3b82f6', color: 'white', borderRadius: '8px', padding: '15px' } },
  decision: { style: { background: '#f59e0b', color: 'white', borderRadius: '8px', padding: '15px' } }
}

const FlowChart = ({ nodes: initialNodes, edges: initialEdges }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

  React.useEffect(() => {
    setNodes(initialNodes)
    setEdges(initialEdges)
  }, [initialNodes, initialEdges, setNodes, setEdges])

  const downloadImage = useCallback(() => {
    // Simple implementation - in production, use html-to-image library
    alert('Download feature: Install html-to-image library for full implementation')
  }, [])

  if (!nodes || nodes.length === 0) {
    return (
      <div className="h-full flex items-center justify-center bg-dark-card rounded-lg border border-dark-border">
        <div className="text-center text-gray-400">
          <FiDownload size={48} className="mx-auto mb-4 opacity-50" />
          <p className="text-lg">No flowchart to display</p>
          <p className="text-sm mt-2">Analyze some code to see the visualization</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full bg-dark-card rounded-lg border border-dark-border overflow-hidden relative">
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={downloadImage}
          className="px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-sm flex items-center gap-2 transition-colors"
        >
          <FiDownload size={16} />
          Download
        </button>
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        attributionPosition="bottom-left"
      >
        <Background color="#334155" gap={16} />
        <Controls />
        <MiniMap 
          nodeColor={(node) => {
            switch (node.type) {
              case 'start': return '#10b981'
              case 'end': return '#ef4444'
              case 'decision': return '#f59e0b'
              default: return '#3b82f6'
            }
          }}
          maskColor="rgba(0, 0, 0, 0.6)"
        />
      </ReactFlow>
    </div>
  )
}

export default FlowChart
