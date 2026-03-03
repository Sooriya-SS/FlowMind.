/**
 * Generate React Flow nodes and edges from logic steps
 * @param {array} steps - Array of logic steps from analyzer
 * @returns {object} Object containing nodes and edges arrays
 */
exports.generateFlowchart = (steps) => {
  const nodes = []
  const edges = []
  
  let yPosition = 0
  const xPosition = 250
  const verticalSpacing = 100

  steps.forEach((step, index) => {
    const nodeId = `node-${index}`
    
    // Determine node style based on type
    let nodeStyle = {}
    let nodeType = 'default'
    
    switch (step.type) {
      case 'start':
        nodeStyle = {
          background: '#10b981',
          color: 'white',
          borderRadius: '50%',
          width: 100,
          height: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          border: '3px solid #059669'
        }
        break
      case 'end':
        nodeStyle = {
          background: '#ef4444',
          color: 'white',
          borderRadius: '50%',
          width: 100,
          height: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          border: '3px solid #dc2626'
        }
        break
      case 'decision':
        nodeStyle = {
          background: '#f59e0b',
          color: 'white',
          borderRadius: '8px',
          padding: '15px 20px',
          fontWeight: '500',
          border: '2px solid #d97706',
          minWidth: 150
        }
        break
      case 'process':
      default:
        nodeStyle = {
          background: '#3b82f6',
          color: 'white',
          borderRadius: '8px',
          padding: '15px 20px',
          fontWeight: '500',
          border: '2px solid #2563eb',
          minWidth: 150
        }
        break
    }

    // Create node
    nodes.push({
      id: nodeId,
      type: nodeType,
      data: { label: step.label },
      position: { x: xPosition, y: yPosition },
      style: nodeStyle
    })

    // Create edge to next node (except for last node)
    if (index < steps.length - 1) {
      edges.push({
        id: `edge-${index}`,
        source: nodeId,
        target: `node-${index + 1}`,
        type: 'smoothstep',
        animated: step.type === 'decision',
        style: { stroke: '#64748b', strokeWidth: 2 }
      })
    }

    yPosition += verticalSpacing
  })

  return { nodes, edges }
}
