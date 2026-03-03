const acorn = require('acorn')
const walk = require('acorn-walk')

/**
 * Parse JavaScript code into AST using Acorn
 * @param {string} code - JavaScript source code
 * @returns {object} AST representation
 */
exports.parseJavaScript = (code) => {
  try {
    const ast = acorn.parse(code, {
      ecmaVersion: 2022,
      sourceType: 'module',
      locations: true
    })

    // Extract meaningful information from AST
    const extracted = {
      type: 'javascript',
      functions: [],
      variables: [],
      loops: [],
      conditions: [],
      statements: []
    }

    walk.simple(ast, {
      FunctionDeclaration(node) {
        extracted.functions.push({
          name: node.id.name,
          params: node.params.map(p => p.name),
          line: node.loc.start.line
        })
      },
      VariableDeclaration(node) {
        node.declarations.forEach(decl => {
          if (decl.id.name) {
            extracted.variables.push({
              name: decl.id.name,
              line: node.loc.start.line,
              used: false // Will be checked later
            })
          }
        })
      },
      ForStatement(node) {
        extracted.loops.push({
          type: 'for',
          line: node.loc.start.line,
          nested: false // Will be calculated
        })
      },
      WhileStatement(node) {
        extracted.loops.push({
          type: 'while',
          line: node.loc.start.line,
          nested: false
        })
      },
      IfStatement(node) {
        extracted.conditions.push({
          type: 'if',
          line: node.loc.start.line,
          hasElse: node.alternate !== null
        })
      }
    })

    extracted.raw = ast
    return extracted

  } catch (error) {
    throw new Error(`JavaScript parsing error: ${error.message}`)
  }
}
