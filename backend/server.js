const express = require('express')
const cors = require('cors')
const analyzeRoutes = require('./routes/analyzeRoutes')

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json({ limit: '10mb' }))

// Routes
app.use('/api', analyzeRoutes)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'FlowMind API is running' })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err)
  res.status(500).json({ 
    error: err.message || 'Internal server error' 
  })
})

app.listen(PORT, () => {
  console.log(`🚀 FlowMind backend running on http://localhost:${PORT}`)
  console.log(`📊 API endpoint: http://localhost:${PORT}/api/analyze`)
})
