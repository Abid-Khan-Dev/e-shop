import express from 'express'
import cors from 'cors'
import connectDb from './config/dbConnect.js'
import authRoutes from './routes/authRoutes.js'
import UserRoutes from './routes/UserRoutes.js'
import cookieParser from 'cookie-parser'

const app = express();
connectdb();

app.use(cors());
app.use(express.json());

app.use("/", ProductRoutes);

app.use('/', authRoutes)
app.use('/', UserRoutes)


// ------------------------------Routes End-----------------

app.listen(4000, () => {
    console.log("Backend is running.");

})
