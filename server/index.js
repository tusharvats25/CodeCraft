// Load env vars first – before any other imports
require('dotenv').config()
// Patches all async route handlers so we don't need try/catch everywhere
require('express-async-errors')

const express  = require('express')
const cors     = require('cors')
const helmet   = require('helmet')
const morgan   = require('morgan')
const rateLimit = require('express-rate-limit')

const connectDB        = require('./config/database')
const logger           = require('./utils/logger')
const errorMiddleware  = require('./middlewares/errorMiddleware')

// Route imports
const authRoutes       = require('./routes/authRoutes')
const problemRoutes    = require('./routes/problemRoutes')
const submissionRoutes = require('./routes/submissionRoutes')
const aiRoutes         = require('./routes/aiRoutes')
const adminRoutes      = require('./routes/adminRoutes')

// ─── App setup ───────────────────────────────────────────────────────────────
const app = express()

// ─── Security headers ────────────────────────────────────────────────────────
app.use(helmet())

// ─── CORS ────────────────────────────────────────────────────────────────────
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  'http://localhost:5173',
]
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, Postman)
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
    callback(new Error(`CORS: origin ${origin} not allowed`))
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

// ─── Body parsing ────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// ─── HTTP request logging ─────────────────────────────────────────────────────
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'))
} else {
  app.use(morgan('combined', { stream: { write: msg => logger.info(msg.trim()) } }))
}

// ─── Global rate limiter (applies to all routes) ──────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' },
})
app.use('/api', globalLimiter)

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  })
})

// ─── API Routes ──────────────────────────────────────────────────────────────
app.use('/api/auth',        authRoutes)
app.use('/api/problems',    problemRoutes)
app.use('/api/submissions', submissionRoutes)
app.use('/api/ai',          aiRoutes)
app.use('/api/admin',       adminRoutes)

// ─── 404 handler ──────────────────────────────────────────────────────────────
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` })
})

// ─── Centralized error handler (must be last) ────────────────────────────────
app.use(errorMiddleware)

// ─── Start server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000

const start = async () => {
  try {
    await connectDB()
    app.listen(PORT, () => {
      logger.info(`🚀 CodeCraft server running on port ${PORT} [${process.env.NODE_ENV}]`)
    })
  } catch (err) {
    logger.error('Failed to start server:', err)
    process.exit(1)
  }
}

start()

module.exports = app
