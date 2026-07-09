import { Router } from "express";
import pdf from "pdf-parse";
import Analysis from "../models/Analysis.js";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../utils/upload.js";
import { analyzeResumeText } from "../services/analysis.service.js";

const router = Router();
router.use(requireAuth);

router.post("/upload", upload.single("resume"), async (req, res, next) => {
  try {
    const parsed = req.file ? await pdf(req.file.buffer) : { text: req.body.text || "" };
    const result = analyzeResumeText(parsed.text);
    const saved = await Analysis.create({ user: req.user.id, resume: req.body.resumeId, extractedText: parsed.text, ...result });
    res.json(saved);
  } catch (e) { next(e); }
});

router.post("/text", async (req, res, next) => {
  try { res.json(await Analysis.create({ user: req.user.id, extractedText: req.body.text, ...analyzeResumeText(req.body.text) })); } catch (e) { next(e); }
});

router.get("/history", async (req, res, next) => {
  try { res.json(await Analysis.find({ user: req.user.id }).sort({ createdAt: -1 }).limit(20)); } catch (e) { next(e); }
});

export default router;
