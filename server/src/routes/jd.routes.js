import { Router } from "express";
import pdf from "pdf-parse";
import JobDescription from "../models/JobDescription.js";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../utils/upload.js";
import { matchJobDescription } from "../services/analysis.service.js";

const router = Router();
router.use(requireAuth);

router.post("/match", upload.single("jd"), async (req, res, next) => {
  try {
    const jdText = req.file ? (await pdf(req.file.buffer)).text : req.body.jdText;
    const match = matchJobDescription(req.body.resumeText, jdText);
    const saved = await JobDescription.create({ user: req.user.id, resume: req.body.resumeId, text: jdText, ...match });
    res.json(saved);
  } catch (e) { next(e); }
});

export default router;
