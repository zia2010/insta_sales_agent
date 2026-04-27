import express from "express";
import dotenv from "dotenv";
import webhookRoutes from "./routes/webhook.route.js";
import { errorHandler } from "./middleware/error.middleware.js";

dotenv.config();

const app = express();

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Routes
app.use("/webhook", webhookRoutes);

// Error handler (must be last)
app.use(errorHandler);

export default app;
