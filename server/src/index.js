import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import resumeRoutes from "./routes/resume.routes.js";
import analysisRoutes from "./routes/analysis.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import jdRoutes from "./routes/jd.routes.js";
import exportRoutes from "./routes/export.routes.js";
import { errorHandler } from "./middleware/error.js";

const app = express();
const port = process.env.PORT || 5000;
const host = process.env.HOST || "127.0.0.1";

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true, credentials: true }));
app.use(express.json({ limit: "3mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "ai-resume-builder-api" }));
app.use("/api/auth", authRoutes);
app.use("/api/resumes", resumeRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/jd", jdRoutes);
app.use("/api/export", exportRoutes);
app.use(errorHandler);

connectDB().finally(() => {
  app.listen(port, host, () => console.log(`API listening on http://${host}:${port}`));
});
