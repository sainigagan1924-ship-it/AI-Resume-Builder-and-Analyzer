import { Router } from "express";
import Resume from "../models/Resume.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try { res.json(await Resume.find({ user: req.user.id }).sort({ updatedAt: -1 })); } catch (e) { next(e); }
});
router.post("/", async (req, res, next) => {
  try { res.status(201).json(await Resume.create({ ...req.body, user: req.user.id })); } catch (e) { next(e); }
});
router.get("/:id", async (req, res, next) => {
  try { res.json(await Resume.findOne({ _id: req.params.id, user: req.user.id })); } catch (e) { next(e); }
});
router.put("/:id", async (req, res, next) => {
  try {
    const resume = await Resume.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true });
    res.json(resume);
  } catch (e) { next(e); }
});
router.delete("/:id", async (req, res, next) => {
  try { await Resume.deleteOne({ _id: req.params.id, user: req.user.id }); res.status(204).end(); } catch (e) { next(e); }
});

export default router;
