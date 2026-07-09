import { Shield, Bell, Moon, Trash2 } from "lucide-react";
import { Button, Card } from "../components/ui";

export default function Settings() {
  const items = [["Dark Mode", "Use a darker workspace for late-night editing.", Moon], ["Notifications", "Email reminders for resume updates and applications.", Bell], ["Security", "Password reset, active sessions, and JWT token controls.", Shield], ["Delete Account", "Permanently remove account data and saved resumes.", Trash2]];
  return <div className="space-y-6"><div><h2 className="text-3xl font-black">Settings</h2><p className="mt-2 text-slate-500">Manage account, security, preferences, and notification controls.</p></div><div className="grid gap-4">{items.map(([title, body, Icon], i) => <Card key={title} className="flex flex-wrap items-center justify-between gap-4 p-5"><div className="flex items-center gap-4"><div className={`rounded-2xl p-3 ${i === 3 ? "bg-red-50 text-red-600" : "bg-blue-50 text-primary"}`}><Icon /></div><div><h3 className="font-black">{title}</h3><p className="mt-1 text-sm text-slate-500">{body}</p></div></div><Button variant={i === 3 ? "danger" : "ghost"}>{i === 3 ? "Delete" : "Configure"}</Button></Card>)}</div></div>;
}
