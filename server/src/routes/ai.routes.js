import { Router } from "express";
import AIHistory from "../models/AIHistory.js";
import { requireAuth } from "../middleware/auth.js";
import { generateAI } from "../services/ai.service.js";

const router = Router();
router.use(requireAuth);

router.post("/generate", async (req, res, next) => {
  try {
    const response = await generateAI(req.body);
    await AIHistory.create({ user: req.user.id, feature: req.body.feature, prompt: req.body.prompt, response });
    res.json({ response });
  } catch (e) { next(e); }
});

router.get("/history", async (req, res, next) => {
  try { res.json(await AIHistory.find({ user: req.user.id }).sort({ createdAt: -1 }).limit(50)); } catch (e) { next(e); }
});

export default router;
