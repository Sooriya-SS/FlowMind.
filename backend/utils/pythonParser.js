/**
 * Simple Python parser (basic implementation)
 * For production, use Python's ast module via child_process or python-shell
 * This is a simplified regex-based parser for demonstration
 */
exports.parsePython = (code) => {
  const extracted = {
    type: 'python',
    functions: [],
    variables: [],
    loops: [],
    conditions: [],
    statements: []
  }

  const lines = code.split('\n')
  
  lines.forEach((line, index) => {
    const trimmed = line.trim()
    const lineNum = index + 1

    // Function definitions
    if (trimmed.startsWith('def ')) {
      const match = trimmed.match(/def\s+(\w+)\s*\((.*?)\)/)
      if (match) {
        extracted.functions.push({
          name: match[1],
          params: match[2] ? match[2].split(',').map(p => p.trim()) : [],
          line: lineNum
        })
      }
    }

    // Variable assignments
    if (trimmed.match(/^\w+\s*=/)) {
      const match = trimmed.match(/^(\w+)\s*=/)
      if (match) {
        extracted.variables.push({
          name: match[1],
          line: lineNum,
          used: false
        })
      }
    }

    // For loops
    if (trimmed.startsWith('for ')) {
      extracted.loops.push({
        type: 'for',
        line: lineNum,
        nested: false
      })
    }

    // While loops
    if (trimmed.startsWith('while ')) {
      extracted.loops.push({
        type: 'while',
        line: lineNum,
        nested: false
      })
    }

    // If statements
    if (trimmed.startsWith('if ')) {
      extracted.conditions.push({
        type: 'if',
        line: lineNum,
        hasElse: false // Would need more complex parsing
      })
    }
  })

  return extracted
}
