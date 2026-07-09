import { Router } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import User from "../models/User.js";

const router = Router();
const authSchema = z.object({ name: z.string().min(2).optional(), email: z.string().email(), password: z.string().min(6) });

function sign(user) {
  return jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || "dev-secret", { expiresIn: "7d" });
}

router.post("/register", async (req, res, next) => {
  try {
    const data = authSchema.extend({ name: z.string().min(2) }).parse(req.body);
    const user = await User.create(data);
    res.status(201).json({ token: sign(user), user: { id: user._id, name: user.name, email: user.email, plan: user.plan } });
  } catch (error) { next(error); }
});

router.post("/login", async (req, res, next) => {
  try {
    const data = authSchema.omit({ name: true }).parse(req.body);
    const user = await User.findOne({ email: data.email });
    if (!user || !(await user.comparePassword(data.password))) return res.status(401).json({ message: "Invalid credentials" });
    res.json({ token: sign(user), user: { id: user._id, name: user.name, email: user.email, plan: user.plan } });
  } catch (error) { next(error); }
});

router.post("/forgot-password", (_req, res) => res.json({ message: "Password reset link queued" }));

export default router;
