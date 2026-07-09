import { Router } from "express";
import PDFDocument from "pdfkit";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

router.post("/pdf", (req, res) => {
  const resume = req.body.resume || {};
  const doc = new PDFDocument({ margin: 50 });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "attachment; filename=resume.pdf");
  doc.pipe(res);
  doc.fontSize(24).text(resume.personal?.name || resume.title || "Resume", { underline: true });
  doc.moveDown().fontSize(12).text(resume.summary || "Professional summary");
  (resume.experience || []).forEach((job) => {
    doc.moveDown().fontSize(14).text(`${job.role} - ${job.company}`);
    (job.bullets || []).forEach((b) => doc.fontSize(11).text(`• ${b}`));
  });
  doc.end();
});

router.post("/docx", async (req, res, next) => {
  try {
    const resume = req.body.resume || {};
    const doc = new Document({ sections: [{ children: [
      new Paragraph({ children: [new TextRun({ text: resume.personal?.name || resume.title || "Resume", bold: true, size: 36 })] }),
      new Paragraph(resume.summary || "Professional summary")
    ] }] });
    const buffer = await Packer.toBuffer(doc);
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    res.setHeader("Content-Disposition", "attachment; filename=resume.docx");
    res.send(buffer);
  } catch (e) { next(e); }
});

export default router;
