import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { atsHistory } from "../lib/data";
import { Card } from "../components/ui";

export default function Analytics() {
  return <div className="space-y-6"><div><h2 className="text-3xl font-black">Analytics</h2><p className="mt-2 text-slate-500">Track resume performance, exports, ATS progress, and job-fit trends.</p></div><Card className="p-6"><h3 className="text-xl font-black">Quality Over Time</h3><div className="mt-6 h-[420px]"><ResponsiveContainer><LineChart data={atsHistory}><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Line type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={4} /><Line type="monotone" dataKey="quality" stroke="#10B981" strokeWidth={4} /></LineChart></ResponsiveContainer></div></Card></div>;
}
