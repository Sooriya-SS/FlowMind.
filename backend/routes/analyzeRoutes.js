const express = require('express')
const router = express.Router()
const analyzeController = require('../controllers/analyzeController')

// POST /api/analyze - Analyze code and generate flowchart
router.post('/analyze', analyzeController.analyzeCode)

module.exports = router
