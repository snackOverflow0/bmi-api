import express from 'express'
import bmiRoutes from './routes/bmiRoutes.js'
import 'dotenv/config'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use('/api/bmi', bmiRoutes)

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})