require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const helmet = require('helmet')
const cors = require('cors')
const path = require('path')

const userRoutes = require('./routes/userRoutes')
const employeeRoutes = require('./routes/employeeRoutes')
const errorHandler = require('./middleware/errorHandler')
const requestLogger = require('./middleware/requestLogger')
const logger = require('./utils/logger')

const {
    apiLimiter,
    authLimiter
} = require('./middleware/rateLimiters')

const app = express()
const PORT = process.env.PORT || 5000

app.use(requestLogger)

app.use(helmet())

app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json({ limit: '10kb' }))

app.use('/uploads', express.static(
    path.join(__dirname, 'uploads'),
    {
        setHeaders: (res) => {
            res.setHeader(
                'Cross-Origin-Resource-Policy',
                'cross-origin'
            )
        }
    }
))

app.use('/api/v1', apiLimiter)

app.use('/api/v1/user', authLimiter, userRoutes)
app.use('/api/v1/emp', employeeRoutes)

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'Server is running'
    })
})

app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    })
})

app.use(errorHandler)

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 10000,
            connectTimeoutMS: 10000
        })

        console.log('MongoDB connected')

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`)
            logger.info('Server started', { port: PORT })
        })
    } catch (error) {
        console.log('MongoDB connection failed:', error.message)
        process.exit(1)
    }
}

startServer()