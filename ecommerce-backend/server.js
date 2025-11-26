import express from "express";
import productroutes from "./routes/productroutes.js";
import Authroutes from "./routes/Authroutes.js";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

// Routes
app.use("/products", productroutes);
app.use("/auth", Authroutes);

// Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
