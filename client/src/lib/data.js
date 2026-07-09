export const templates = [
  { id: "minimal", name: "Minimal", accent: "#111827", tone: "Calm editorial resume with crisp spacing." },
  { id: "modern", name: "Modern", accent: "#2563EB", tone: "Blue-led ATS friendly layout for product and tech roles." },
  { id: "professional", name: "Professional", accent: "#059669", tone: "Confident structure for senior and consulting profiles." },
  { id: "corporate", name: "Corporate", accent: "#4F46E5", tone: "Dense executive format with strong section hierarchy." },
  { id: "creative", name: "Creative", accent: "#DB2777", tone: "Portfolio-forward layout for design and brand roles." }
];

export const sampleResume = {
  title: "Senior Product Engineer Resume",
  template: "modern",
  personal: {
    name: "Aarav Mehta",
    role: "Senior Software Engineer",
    email: "aarav@example.com",
    phone: "+1 415 555 0199",
    location: "San Francisco, CA",
    links: "linkedin.com/in/aarav | github.com/aarav"
  },
  summary: "Senior software engineer specializing in AI product experiences, distributed systems, and high-polish SaaS interfaces.",
  experience: [
    { company: "Northstar AI", role: "Senior Software Engineer", period: "2022 - Present", bullets: ["Launched an AI resume intelligence workflow used by 80k monthly users.", "Reduced analysis latency by 42% with streaming APIs and cached enrichment."] },
    { company: "Canopy Cloud", role: "Frontend Engineer", period: "2019 - 2022", bullets: ["Built design-system primitives adopted across six revenue teams.", "Improved activation by 18% through guided onboarding and analytics."] }
  ],
  education: [{ school: "University of Waterloo", degree: "B.S. Computer Science", period: "2015 - 2019" }],
  projects: [{ name: "Career Graph", detail: "AI-powered roadmap generator that maps skills to target job descriptions." }],
  skills: ["React", "Node.js", "MongoDB", "AI SDKs", "System Design", "Accessibility", "Analytics"],
  certificates: ["AWS Solutions Architect", "MongoDB Developer"],
  achievements: ["Speaker at SaaSConf 2025", "Patent pending for resume scoring explainability"],
  languages: ["English", "Hindi"],
  interests: ["Mentoring", "Product strategy"],
  responsibilities: ["Engineering hiring panel", "Design system guild lead"],
  customSections: [{ title: "Open Source", items: ["Maintainer of a resume parsing utility with 4k stars."] }]
};

export const dashboardStats = [
  { label: "Total Resumes", value: "12", delta: "+3 this month" },
  { label: "Average ATS Score", value: "86", delta: "+11 improvement" },
  { label: "Downloads", value: "248", delta: "PDF and DOCX" },
  { label: "AI Suggestions", value: "1.4k", delta: "Across all versions" }
];

export const atsHistory = [
  { name: "Jan", score: 58, quality: 62 },
  { name: "Feb", score: 64, quality: 70 },
  { name: "Mar", score: 73, quality: 76 },
  { name: "Apr", score: 81, quality: 82 },
  { name: "May", score: 86, quality: 88 },
  { name: "Jun", score: 91, quality: 90 }
];

export const activities = [
  "Modern template exported as PDF",
  "JD match improved from 61% to 82%",
  "AI rewrote 6 experience bullets",
  "Cover letter generated for Product Engineer role"
];

export const analysisResult = {
  atsScore: 88,
  formattingScore: 93,
  grammarScore: 91,
  readability: 84,
  keywordDensity: 76,
  missingSections: ["Certifications", "Quantified achievements"],
  strengths: ["Clear role targeting", "Strong technical vocabulary", "Readable structure"],
  weaknesses: ["Some bullets lack metrics", "Leadership scope could be clearer"],
  suggestions: ["Add 3-5 measurable outcomes", "Mirror JD keywords in summary", "Move core skills above projects"]
};

export const skillDistribution = [
  { name: "Frontend", value: 36 },
  { name: "Backend", value: 28 },
  { name: "AI", value: 18 },
  { name: "Product", value: 18 }
];
