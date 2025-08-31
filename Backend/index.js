import dotenv from 'dotenv'
dotenv.config({ path: './.env' })

import express from 'express'
import cors from 'cors'
import { connectDB } from './app.js'
import { router } from './routes.js'

const app = express()

// 🛡️ Enable CORS BEFORE routes
app.use(cors())

// 🔧 Middleware to parse JSON
app.use(express.json())

// 🛣️ Routes
app.use('/', router)
app.use('/api', router)

// 🧠 Connect to DB and start server
connectDB()
  .then(() => {
    console.log("App is connected to db")
    app.listen(process.env.PORT || 8000, () => {
      console.log("App is listening")
    })
  })
  .catch(err => {
    console.log("Failed to connect: ", err)
  })
