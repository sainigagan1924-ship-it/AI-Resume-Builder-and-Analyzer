import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, FileSearch, Layers3, Sparkles, UploadCloud, Wand2 } from "lucide-react";
import { Button, Card, SectionTitle } from "../components/ui";

const features = [
  ["AI Resume Builder", "Create, reorder, duplicate, and improve every resume section.", Layers3],
  ["ATS Analyzer", "Score formatting, grammar, readability, keywords, and missing sections.", FileSearch],
  ["JD Matcher", "Compare resumes to job descriptions and surface precise gaps.", Wand2],
  ["AI Career Tools", "Generate summaries, bullets, cover letters, portfolios, and interview questions.", Sparkles],
  ["PDF Upload", "Extract text and turn older resumes into structured editable drafts.", UploadCloud],
  ["Export & Share", "Download PDF, DOCX, print, publish links, and QR codes.", CheckCircle2]
];

export default function Landing() {
  return (
    <div className="overflow-hidden bg-white text-ink">
      <nav className="fixed left-1/2 top-4 z-40 flex w-[min(1120px,calc(100%-24px))] -translate-x-1/2 items-center justify-between rounded-3xl border border-slate-200 bg-white/80 px-5 py-3 shadow-soft backdrop-blur">
        <Link to="/" className="font-black">ResumeAI</Link>
        <div className="hidden gap-6 text-sm font-semibold text-slate-600 md:flex"><a href="#features">Features</a><a href="#pricing">Pricing</a><Link to="/templates">Templates</Link></div>
        <Link to="/login"><Button className="px-4 py-2">Login <ArrowRight size={16} /></Button></Link>
      </nav>
      <section className="relative min-h-[92vh] px-6 pt-32">
        <motion.div animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 7 }} className="absolute right-10 top-28 h-56 w-56 rounded-full bg-blue-100 blur-3xl" />
        <div className="absolute inset-0 soft-grid opacity-50" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.9fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-bold text-primary">AI Resume Builder & Analyzer</p>
            <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[1.02] md:text-7xl">Build a resume that passes scanners and impresses humans.</h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-600">A premium SaaS workspace for resume creation, ATS scoring, job-description matching, AI rewriting, exports, and career collateral.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link to="/dashboard"><Button>Open dashboard <ArrowRight size={18} /></Button></Link><Link to="/analysis"><Button variant="ghost">Analyze resume</Button></Link></div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-[28px] p-4 shadow-glass">
            <div className="rounded-[22px] bg-white p-5 shadow-soft">
              <div className="mb-4 flex items-center justify-between"><span className="font-black">ATS Readiness</span><span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-600">91%</span></div>
              {["Impact bullets", "Keyword coverage", "Formatting", "Readability"].map((x, i) => <div key={x} className="mb-4"><div className="mb-2 flex justify-between text-sm"><b>{x}</b><span>{92 - i * 5}%</span></div><div className="h-2 rounded-full bg-slate-100"><motion.div initial={{ width: 0 }} animate={{ width: `${92 - i * 5}%` }} className="h-2 rounded-full primary-gradient" /></div></div>)}
              <div className="mt-6 rounded-3xl bg-slate-50 p-5"><p className="font-bold">AI Suggestion</p><p className="mt-2 text-sm leading-6 text-slate-600">Add measurable hiring impact to your leadership bullets and mirror Kubernetes from the JD.</p></div>
            </div>
          </motion.div>
        </div>
      </section>
      <section id="features" className="px-6 py-24">
        <SectionTitle eyebrow="Platform" title="Everything a commercial resume product needs">Fast creation, deep analysis, polished exports, and AI assistance in one coherent workspace.</SectionTitle>
        <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">{features.map(([title, body, Icon], i) => <Card key={title} delay={i * .05} className="p-6"><Icon className="text-primary" /><h3 className="mt-5 text-xl font-black">{title}</h3><p className="mt-3 leading-7 text-slate-600">{body}</p></Card>)}</div>
      </section>
      <section id="pricing" className="bg-slate-50 px-6 py-24">
        <SectionTitle eyebrow="Pricing" title="Launch-friendly plans" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">{["Starter", "Pro", "Team"].map((plan, i) => <Card key={plan} className={`p-7 ${i === 1 ? "ring-2 ring-primary" : ""}`}><h3 className="text-2xl font-black">{plan}</h3><p className="mt-4 text-4xl font-black">${[0, 19, 49][i]}<span className="text-base text-slate-500">/mo</span></p><p className="mt-4 text-slate-600">Resume builder, analyzer, exports, AI tools, templates, and history.</p><Button className="mt-7 w-full justify-center" variant={i === 0 ? "ghost" : "primary"}>Choose {plan}</Button></Card>)}</div>
      </section>
    </div>
  );
}
