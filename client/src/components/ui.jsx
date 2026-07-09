import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export function Button({ children, className = "", variant = "primary", ...props }) {
  const styles = variant === "ghost"
    ? "bg-white text-ink border border-slate-200 hover:border-slate-300"
    : variant === "danger"
      ? "bg-red-600 text-white hover:bg-red-700"
      : "primary-gradient text-white shadow-glass";
  return (
    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className={`relative overflow-hidden rounded-2xl px-5 py-3 font-semibold transition ${styles} ${className}`} {...props}>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      <span className="absolute inset-0 translate-y-full bg-white/20 transition group-hover:translate-y-0" />
    </motion.button>
  );
}

export function Card({ children, className = "", delay = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.45 }} className={`rounded-3xl border border-slate-200 bg-white shadow-soft ${className}`}>
      {children}
    </motion.div>
  );
}

export function StatCard({ label, value, delta, icon: Icon }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-black text-ink">{value}</p>
          <p className="mt-2 text-sm text-emerald-600">{delta}</p>
        </div>
        {Icon && <div className="rounded-2xl bg-blue-50 p-3 text-primary"><Icon size={20} /></div>}
      </div>
    </Card>
  );
}

export function SectionTitle({ eyebrow, title, children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-3xl text-center">
      {eyebrow && <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>}
      <h2 className="mt-3 text-3xl font-black text-ink md:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-lg leading-8 text-slate-600">{children}</p>}
    </motion.div>
  );
}

export function Progress({ value, tone = "blue" }) {
  const color = tone === "green" ? "from-emerald-500 to-green-400" : tone === "red" ? "from-red-500 to-rose-400" : "from-primary to-skyblue";
  return <div className="h-3 overflow-hidden rounded-full bg-slate-100"><motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} className={`h-full rounded-full bg-gradient-to-r ${color}`} /></div>;
}

export function Loader({ label = "Loading" }) {
  return <div className="grid min-h-screen place-items-center bg-white"><div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-5 py-4 shadow-soft"><Loader2 className="animate-spin text-primary" /> <span className="font-semibold">{label}</span></div></div>;
}

export function Skeleton({ className = "" }) {
  return <div className={`animate-pulse rounded-2xl bg-slate-100 ${className}`} />;
}
