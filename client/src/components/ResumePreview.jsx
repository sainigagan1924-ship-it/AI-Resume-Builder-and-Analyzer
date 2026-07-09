import { motion } from "framer-motion";

export default function ResumePreview({ resume, template }) {
  const accent = {
    minimal: "#111827", modern: "#2563EB", professional: "#059669", corporate: "#4F46E5", creative: "#DB2777"
  }[template || resume.template] || "#2563EB";

  return (
    <motion.div layout className="mx-auto min-h-[840px] w-full max-w-[760px] rounded-[24px] border border-slate-200 bg-white p-8 shadow-soft">
      <div className="border-b pb-5" style={{ borderColor: accent }}>
        <h1 className="text-4xl font-black tracking-tight" style={{ color: accent }}>{resume.personal.name}</h1>
        <p className="mt-1 text-lg font-semibold text-slate-700">{resume.personal.role}</p>
        <p className="mt-3 text-sm text-slate-500">{resume.personal.email} | {resume.personal.phone} | {resume.personal.location}</p>
        <p className="text-sm text-slate-500">{resume.personal.links}</p>
      </div>
      <ResumeSection title="Summary" accent={accent}><p>{resume.summary}</p></ResumeSection>
      <ResumeSection title="Experience" accent={accent}>
        {resume.experience.map((job, i) => (
          <div key={`${job.company}-${i}`} className="mb-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-bold text-ink">{job.role}, {job.company}</h3>
              <span className="text-sm text-slate-500">{job.period}</span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        ))}
      </ResumeSection>
      <div className="grid gap-5 md:grid-cols-2">
        <ResumeSection title="Education" accent={accent}>{resume.education.map((e) => <p key={e.school}><b>{e.degree}</b><br />{e.school}, {e.period}</p>)}</ResumeSection>
        <ResumeSection title="Skills" accent={accent}><div className="flex flex-wrap gap-2">{resume.skills.map((s) => <span key={s} className="rounded-full bg-slate-100 px-3 py-1 text-sm">{s}</span>)}</div></ResumeSection>
      </div>
      <ResumeSection title="Projects" accent={accent}>{resume.projects.map((p) => <p key={p.name}><b>{p.name}</b> - {p.detail}</p>)}</ResumeSection>
    </motion.div>
  );
}

function ResumeSection({ title, accent, children }) {
  return <section className="mt-6 text-sm leading-6 text-slate-700"><h2 className="mb-3 text-sm font-black uppercase tracking-[0.2em]" style={{ color: accent }}>{title}</h2>{children}</section>;
}
