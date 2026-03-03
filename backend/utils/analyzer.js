/**
 * Analyze code logic and detect issues
 * @param {object} ast - Parsed AST from parser
 * @param {string} language - Programming language
 * @returns {object} Analysis result with steps, issues, and complexity
 */
exports.analyzeLogic = (ast, language) => {
  const issues = []
  const steps = []
  let complexity = 'O(1)'

  // Add start node
  steps.push({ type: 'start', label: 'Start' })

  // Analyze functions
  if (ast.functions.length > 0) {
    ast.functions.forEach(func => {
      steps.push({
        type: 'process',
        label: `Function: ${func.name}(${func.params.join(', ')})`
      })
    })
  }

  // Analyze variables
  if (ast.variables.length > 0) {
    ast.variables.forEach(variable => {
      steps.push({
        type: 'process',
        label: `Declare: ${variable.name}`
      })
    })

    // Check for unused variables (simplified check)
    const unusedVars = ast.variables.filter(v => !v.used)
    if (unusedVars.length > 0) {
      unusedVars.forEach(v => {
        issues.push(`Unused variable '${v.name}' at line ${v.line}`)
      })
    }
  }

  // Analyze loops and calculate complexity
  if (ast.loops.length > 0) {
    let nestedLevel = 0
    let maxNesting = 0

    ast.loops.forEach((loop, index) => {
      // Simple nesting detection (would need proper scope analysis)
      if (index > 0 && ast.loops[index - 1].line < loop.line) {
        nestedLevel++
      }
      maxNesting = Math.max(maxNesting, nestedLevel)

      steps.push({
        type: 'process',
        label: `${loop.type.toUpperCase()} loop`
      })
      steps.push({
        type: 'decision',
        label: 'Loop condition?'
      })
    })

    // Calculate complexity based on nesting
    if (maxNesting === 0) {
      complexity = 'O(n)'
    } else if (maxNesting === 1) {
      complexity = 'O(n²)'
    } else if (maxNesting === 2) {
      complexity = 'O(n³)'
    } else {
      complexity = `O(n^${maxNesting + 1})`
    }

    // Check for deep nesting
    if (maxNesting > 2) {
      issues.push(`Deep nesting detected (${maxNesting + 1} levels) - consider refactoring`)
    }

    // Check for potential infinite loops (basic check)
    ast.loops.forEach(loop => {
      if (loop.type === 'while') {
        issues.push(`Potential infinite loop at line ${loop.line} - verify loop condition`)
      }
    })
  }

  // Analyze conditions
  if (ast.conditions.length > 0) {
    ast.conditions.forEach(condition => {
      steps.push({
        type: 'decision',
        label: 'IF condition?'
      })
      steps.push({
        type: 'process',
        label: 'True branch'
      })
      if (condition.hasElse) {
        steps.push({
          type: 'process',
          label: 'False branch'
        })
      }
    })
  }

  // Add return/end node
  steps.push({ type: 'process', label: 'Return result' })
  steps.push({ type: 'end', label: 'End' })

  return {
    steps,
    issues,
    complexity
  }
}
