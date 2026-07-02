import express from "express";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/recommend", recommendationRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Server is running good");
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});