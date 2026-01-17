import express from "express";
import cors from "cors";
import profileRoutes from "./routes/profile.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// ✅ HEALTH CHECK (REQUIRED BY ASSESSMENT)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// API routes
app.use("/api", profileRoutes);

// root sanity check (optional but helpful)
app.get("/", (req, res) => {
  res.send("Me-API Playground backend running");
});

export default app;
