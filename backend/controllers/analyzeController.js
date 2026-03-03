const { parseJavaScript } = require('../utils/parser')
const { parsePython } = require('../utils/pythonParser')
const { analyzeLogic } = require('../utils/analyzer')
const { generateFlowchart } = require('../utils/flowchartGenerator')

exports.analyzeCode = async (req, res) => {
  try {
    const { code, language } = req.body

    // Validation
    if (!code || !code.trim()) {
      return res.status(400).json({ error: 'Code is required' })
    }

    if (!['javascript', 'python'].includes(language)) {
      return res.status(400).json({ error: 'Invalid language. Use "javascript" or "python"' })
    }

    // Parse code based on language
    let ast
    try {
      if (language === 'javascript') {
        ast = parseJavaScript(code)
      } else {
        ast = parsePython(code)
      }
    } catch (parseError) {
      return res.status(400).json({ 
        error: 'Syntax error in code',
        details: parseError.message 
      })
    }

    // Analyze logic and detect issues
    const analysis = analyzeLogic(ast, language)

    // Generate flowchart nodes and edges
    const flowchart = generateFlowchart(analysis.steps)

    // Return complete result
    res.json({
      nodes: flowchart.nodes,
      edges: flowchart.edges,
      issues: analysis.issues,
      complexity: analysis.complexity
    })

  } catch (error) {
    console.error('Analysis error:', error)
    res.status(500).json({ 
      error: 'Failed to analyze code',
      details: error.message 
    })
  }
}
