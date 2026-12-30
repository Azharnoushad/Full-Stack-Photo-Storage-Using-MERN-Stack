import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectToMongoDB } from "./config/db.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));

// connect database
connectToMongoDB()

// API Routes
app.get("/", (req, res) => {
  res.send("Server is live");
});

app.use((error, req, res, next) => {
  console.log(error);
  res.status(500).json({ message: error.message || "Internal Server Error!" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>
  console.log(`Server is running at  http://localhost:${PORT}`),
);
