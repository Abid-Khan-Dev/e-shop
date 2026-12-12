import express from 'express'
import cors from 'cors'
import connectDb from './config/database.js'
import authRoutes from './routes/auth.js'
import cookieParser from 'cookie-parser'

const app = express()
connectDb()

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(cookieParser())
app.use(express.json())


app.use('/', authRoutes)


app.listen(4000, () => {
    console.log("Backend is running.");

})