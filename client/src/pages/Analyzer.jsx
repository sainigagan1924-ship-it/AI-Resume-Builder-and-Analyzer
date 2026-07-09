import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { useSelector } from "react-redux";
import { Button, Card, Progress } from "../components/ui";

export default function Analyzer() {
  const [file, setFile] = useState(null);
  const result = useSelector((s) => s.analysis.result);
  const metrics = [["ATS Score", result.atsScore], ["Formatting Score", result.formattingScore], ["Grammar Score", result.grammarScore], ["Readability", result.readability], ["Keyword Density", result.keywordDensity]];
  return (
    <div className="space-y-6"><div><h2 className="text-3xl font-black">Resume Analysis</h2><p className="mt-2 text-slate-500">Upload PDF, extract text, and score the resume for ATS readiness.</p></div>
      <Card className="p-6"><label className="grid cursor-pointer place-items-center rounded-3xl border-2 border-dashed border-blue-200 bg-blue-50/50 p-10 text-center"><UploadCloud className="text-primary" size={36} /><p className="mt-4 font-black">{file ? file.name : "Drop PDF resume or click to upload"}</p><input type="file" accept="application/pdf" hidden onChange={(e) => setFile(e.target.files?.[0])} /></label><Button className="mt-5">Analyze Resume</Button></Card>
      <div className="grid gap-6 xl:grid-cols-[.9fr_1.1fr]">
        <Card className="p-6"><h3 className="text-xl font-black">Scores</h3><div className="mt-6 space-y-5">{metrics.map(([label, value]) => <div key={label}><div className="mb-2 flex justify-between text-sm font-bold"><span>{label}</span><span>{value}%</span></div><Progress value={value} tone={value > 85 ? "green" : "blue"} /></div>)}</div></Card>
        <Card className="p-6"><h3 className="text-xl font-black">AI Review</h3><div className="mt-5 grid gap-4 md:grid-cols-2">{["strengths","weaknesses","suggestions","missingSections"].map((key) => <div key={key} className="rounded-2xl bg-slate-50 p-4"><h4 className="font-black capitalize">{key.replace(/([A-Z])/g, " $1")}</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">{result[key].map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div></Card>
      </div>
    </div>
  );
}
