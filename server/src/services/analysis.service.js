const requiredSections = ["experience", "education", "skills", "summary", "projects"];

export function analyzeResumeText(text = "") {
  const words = text.toLowerCase().match(/[a-z0-9+#.-]+/g) || [];
  const unique = new Set(words);
  const hasMetric = /\b\d+%|\$\d+|\b\d+x\b|\b\d+\+/.test(text);
  const missingSections = requiredSections.filter((s) => !text.toLowerCase().includes(s));
  const keywordDensity = Math.min(96, Math.round((unique.size / Math.max(words.length, 1)) * 120));
  const formattingScore = text.length > 800 ? 90 : 72;
  const grammarScore = /  |,,|\.{2,}/.test(text) ? 72 : 91;
  const readability = words.length > 120 ? 86 : 74;
  const atsScore = Math.round((formattingScore + grammarScore + readability + keywordDensity) / 4) - missingSections.length * 2 + (hasMetric ? 4 : 0);
  return {
    atsScore: Math.max(30, Math.min(98, atsScore)),
    formattingScore,
    grammarScore,
    readability,
    keywordDensity,
    missingSections,
    strengths: ["Clear technical vocabulary", "Readable section structure", hasMetric ? "Uses quantified achievements" : "Strong action verbs"],
    weaknesses: missingSections.length ? [`Missing ${missingSections.join(", ")}`] : ["Some bullets can be more role-specific"],
    suggestions: ["Add measurable business outcomes", "Mirror exact keywords from target job descriptions", "Keep section headings conventional for ATS parsing"]
  };
}

export function matchJobDescription(resumeText = "", jdText = "") {
  const resumeWords = new Set((resumeText.toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g) || []));
  const jdWords = [...new Set(jdText.toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g) || [])].filter((w) => !["and","the","with","for","you","our","are","will","this"].includes(w));
  const matched = jdWords.filter((w) => resumeWords.has(w));
  const missing = jdWords.filter((w) => !resumeWords.has(w)).slice(0, 12);
  const overallMatch = jdWords.length ? Math.round((matched.length / jdWords.length) * 100) : 0;
  return {
    overallMatch,
    keywordMatch: overallMatch,
    missingSkills: missing.filter((w) => ["react","node","mongodb","kubernetes","analytics","experimentation","leadership","ai"].includes(w)),
    missingKeywords: missing,
    experienceGap: overallMatch > 75 ? "Minor wording gaps; experience appears aligned." : "Resume needs more explicit evidence for core JD requirements.",
    recommendations: ["Add missing keywords naturally in summary and skills", "Rewrite bullets to include job-specific outcomes", "Prioritize recent relevant experience"]
  };
}
