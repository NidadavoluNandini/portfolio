import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import contactRoutes from './routes/contact.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const allowedOrigins = (process.env.CLIENT_ORIGIN || process.env.FRONTEND_URL || 'http://localhost:5173')
	.split(',')
	.map((origin) => origin.trim())
	.filter(Boolean)

// Connect to MongoDB
connectDB()

// Middleware
app.use(
	cors({
		origin(origin, callback) {
			if (!origin || allowedOrigins.includes(origin)) {
				callback(null, true)
				return
			}

			callback(new Error(`CORS blocked for origin: ${origin}`))
		},
		methods: ['GET', 'POST', 'OPTIONS'],
		allowedHeaders: ['Content-Type'],
	})
)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/contact', contactRoutes)

app.get('/', (req, res) => res.json({ message: 'Portfolio API is running' }))

app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
