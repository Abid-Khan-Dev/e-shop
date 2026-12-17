import express from "express";
import cors from "cors";
import connectdb from "./config/dbconnect.js";
import ProductRoutes from "./routes/ProductRoutes.js";

const app = express();
connectdb();

app.use(cors());
app.use(express.json());

app.use("/", ProductRoutes);

app.listen(5000, () => {
  console.log("Backend is running 5000");
});
