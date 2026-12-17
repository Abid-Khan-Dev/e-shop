import express from 'express'
import cors from 'cors'
import connectDb from './config/dbConnect.js'
import UserRoutes from './routes/UserRoutes.js'
import cookieParser from 'cookie-parser'
import ProductRoutes from './routes/ProductRoutes.js'

const app = express();
connectDb();

app.use(cors());
app.use(express.json());

app.use("/", ProductRoutes);
app.use('/', UserRoutes)


// ------------------------------Routes End-----------------

app.listen(4000, () => {
    console.log("Backend is running.");

})
