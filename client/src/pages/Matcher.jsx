import { useSelector } from "react-redux";
import { Button, Card, Progress } from "../components/ui";

export default function Matcher() {
  const { match, missingKeywords } = useSelector((s) => s.analysis);
  return (
    <div className="grid gap-6 xl:grid-cols-[.9fr_1.1fr]">
      <div className="space-y-6"><div><h2 className="text-3xl font-black">JD Matcher</h2><p className="mt-2 text-slate-500">Paste a job description or upload PDF to compare against the active resume.</p></div><Card className="p-6"><textarea className="min-h-[360px] w-full rounded-3xl border border-slate-200 p-5 outline-none focus:border-primary" placeholder="Paste job description..." defaultValue={"We need a Senior Software Engineer with React, Node.js, MongoDB, Kubernetes, experimentation, analytics, and AI product experience."} /><Button className="mt-4">Compare with Resume</Button></Card></div>
      <div className="space-y-6"><Card className="p-6"><div className="flex items-end justify-between"><div><p className="text-sm font-bold text-slate-500">Overall Match</p><h3 className="text-6xl font-black">{match}%</h3></div><span className="rounded-full bg-emerald-50 px-4 py-2 font-bold text-emerald-600">Strong fit</span></div><div className="mt-6"><Progress value={match} tone="green" /></div></Card><Card className="p-6"><h3 className="text-xl font-black">Keyword Gaps</h3><div className="mt-4 flex flex-wrap gap-2">{missingKeywords.map((k) => <span key={k} className="rounded-full bg-red-50 px-3 py-2 text-sm font-bold text-red-600">{k}</span>)}</div><div className="mt-6 rounded-3xl bg-blue-50 p-5"><p className="font-black text-primary">AI Recommendation</p><p className="mt-2 leading-7 text-slate-600">Add Kubernetes to skills, mention experimentation in summary, and quantify cost optimization impact in recent experience.</p></div></Card><Card className="p-6"><h3 className="text-xl font-black">Highlighted Resume Keywords</h3><p className="mt-4 leading-8 text-slate-600">Senior engineer with <mark>React</mark>, <mark>Node.js</mark>, <mark>MongoDB</mark>, <mark>AI product</mark>, analytics, and design-system leadership experience.</p></Card></div>
    </div>
  );
}
