import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { BarChart3, Bot, FileCheck2, FileText, LayoutDashboard, LogOut, Settings, Sparkles, User, Wand2 } from "lucide-react";
import { logout } from "../store/store";

const nav = [
  ["Dashboard", "/dashboard", LayoutDashboard],
  ["Resume Builder", "/builder", FileText],
  ["Templates", "/templates", Sparkles],
  ["Resume Analysis", "/analysis", FileCheck2],
  ["JD Matcher", "/jd-matcher", Wand2],
  ["AI Assistant", "/assistant", Bot],
  ["Analytics", "/analytics", BarChart3],
  ["Profile", "/profile", User],
  ["Settings", "/settings", Settings]
];

export default function AppLayout() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 text-ink">
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-72 border-r border-slate-200 bg-white/90 p-5 backdrop-blur xl:block">
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl primary-gradient font-black text-white">AI</div>
          <div><p className="font-black">ResumeAI</p><p className="text-xs text-slate-500">Builder & Analyzer</p></div>
        </div>
        <nav className="space-y-1">
          {nav.map(([label, href, Icon]) => (
            <NavLink key={href} to={href} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${isActive ? "bg-blue-50 text-primary" : "text-slate-600 hover:bg-slate-50 hover:text-ink"}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <button onClick={() => { dispatch(logout()); navigate("/"); }} className="absolute bottom-5 flex w-[calc(100%-2.5rem)] items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50"><LogOut size={18} /> Logout</button>
      </aside>
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 px-5 py-4 backdrop-blur xl:ml-72">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Welcome back</p>
            <h1 className="text-xl font-black">{user?.name || "Founder"}</h1>
          </div>
          <div className="hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-500 md:block">⌘K Search resumes, templates, AI actions</div>
        </div>
      </header>
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-4 py-6 xl:ml-72 xl:px-8">
        <Outlet />
      </motion.main>
    </div>
  );
}
