import { useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import { Button, Card } from "../components/ui";

const prompts = ["Generate Professional Summary", "Improve Bullet Points", "Grammar Correction", "Achievement Generator", "Project Description Generator", "Skill Suggestions", "ATS Optimization", "Cover Letter Generator", "LinkedIn Optimizer", "Interview Questions Generator"];

export default function Assistant() {
  const [messages, setMessages] = useState([{ role: "ai", text: "I can rewrite bullets, optimize ATS keywords, generate a cover letter, or prepare interview questions." }]);
  const send = (text) => setMessages((m) => [...m, { role: "user", text }, { role: "ai", text: "Here is a launch-ready improvement: quantify the business outcome, mirror the job description language, and keep each bullet under two lines." }]);
  return (
    <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
      <Card className="p-5"><h2 className="text-2xl font-black">AI Assistant</h2><div className="mt-5 space-y-2">{prompts.map((p) => <button onClick={() => send(p)} key={p} className="flex w-full items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-left text-sm font-bold hover:bg-blue-50 hover:text-primary"><Sparkles size={16} /> {p}</button>)}</div></Card>
      <Card className="flex min-h-[720px] flex-col p-5"><div className="flex-1 space-y-4 overflow-auto scrollbar-thin">{messages.map((m, i) => <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}><div className={`max-w-xl rounded-3xl px-5 py-4 ${m.role === "user" ? "primary-gradient text-white" : "bg-slate-50 text-slate-700"}`}>{m.role === "ai" && <Bot className="mb-2 text-primary" size={18} />}<p className="leading-7">{m.text}</p></div></div>)}</div><form onSubmit={(e) => { e.preventDefault(); const v = e.currentTarget.message.value; if (v) send(v); e.currentTarget.reset(); }} className="mt-4 flex gap-3"><input name="message" className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-primary" placeholder="Ask for a rewrite, summary, or keyword plan..." /><Button><Send size={18} /></Button></form></Card>
    </div>
  );
}
