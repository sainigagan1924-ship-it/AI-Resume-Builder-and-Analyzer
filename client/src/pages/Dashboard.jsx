import { Link } from "react-router-dom";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FileCheck2, FileText, Sparkles, Wand2 } from "lucide-react";
import { activities, atsHistory, dashboardStats, skillDistribution } from "../lib/data";
import { Button, Card, StatCard } from "../components/ui";

export default function Dashboard() {
  const icons = [FileText, FileCheck2, Wand2, Sparkles];
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h2 className="text-3xl font-black">Command center</h2><p className="mt-2 text-slate-500">Create, analyze, match, export, and optimize every career asset.</p></div>
        <div className="flex gap-3"><Link to="/builder"><Button>Create Resume</Button></Link><Link to="/analysis"><Button variant="ghost">Analyze Resume</Button></Link></div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{dashboardStats.map((s, i) => <StatCard key={s.label} {...s} icon={icons[i]} />)}</div>
      <div className="grid gap-6 xl:grid-cols-[1.25fr_.75fr]">
        <Card className="p-6"><h3 className="text-xl font-black">ATS History</h3><div className="mt-6 h-80"><ResponsiveContainer><AreaChart data={atsHistory}><defs><linearGradient id="blue" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563EB" stopOpacity={0.35}/><stop offset="95%" stopColor="#2563EB" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Area type="monotone" dataKey="score" stroke="#2563EB" fill="url(#blue)" strokeWidth={3} /><Area type="monotone" dataKey="quality" stroke="#10B981" fill="transparent" strokeWidth={3} /></AreaChart></ResponsiveContainer></div></Card>
        <Card className="p-6"><h3 className="text-xl font-black">Skill Distribution</h3><div className="mt-6 h-80"><ResponsiveContainer><PieChart><Pie data={skillDistribution} dataKey="value" innerRadius={70} outerRadius={110}>{skillDistribution.map((_, i) => <Cell key={i} fill={["#2563EB", "#10B981", "#6366F1", "#F43F5E"][i]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div></Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2"><h3 className="text-xl font-black">Resume Quality</h3><div className="mt-6 h-64"><ResponsiveContainer><BarChart data={atsHistory}><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="quality" radius={[12,12,0,0]} fill="#3B82F6" /></BarChart></ResponsiveContainer></div></Card>
        <Card className="p-6"><h3 className="text-xl font-black">Recent Activity</h3><div className="mt-5 space-y-4">{activities.map((a) => <div key={a} className="rounded-2xl bg-slate-50 p-4 text-sm font-medium text-slate-600">{a}</div>)}</div></Card>
      </div>
    </div>
  );
}
