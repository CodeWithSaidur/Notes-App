import express from 'express'
import dotenv from 'dotenv'
import { notesRouter } from './src/routes/notes.routes.js'
import { connectDB } from './src/config/db.js'
import { ratelimiter } from './src/middleware/ratelimit.middleware.js'
import cors from 'cors'
dotenv.config()

const app = express()
app.use(express.json())
app.use(
  cors({
    origin: process.env.CLIENT_URL  // frontent url
  })
)
app.use(ratelimiter)

app.get('/', (req, res) => {
  res.send('Server is running')
})

app.use('/api/notes', notesRouter)

const PORT = process.env.PORT || 3000

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`click http://localhost:${PORT}`)
    })
  })
  .catch(err => {
    console.error('Error connecting to MongoDB:', err)
    process.exit(1)
  })
