import { useDispatch, useSelector } from "react-redux";
import { Copy, Download, GripVertical, Plus, Printer, Trash2, Undo2 } from "lucide-react";
import { Button, Card } from "../components/ui";
import ResumePreview from "../components/ResumePreview";
import { addSkill, deleteExperience, duplicateExperience, updateResume } from "../store/store";

export default function Builder({ previewOnly = false }) {
  const { current, selectedTemplate, history } = useSelector((s) => s.resume);
  const dispatch = useDispatch();
  if (previewOnly) return <ResumePreview resume={current} template={selectedTemplate} />;
  return (
    <div className="grid gap-6 2xl:grid-cols-[520px_1fr]">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-3xl font-black">Resume Builder</h2><p className="mt-2 text-slate-500">Autosaved live preview with section controls.</p></div><Button><Download size={18} /> Export</Button></div>
        <Card className="p-5">
          <h3 className="font-black">Personal Information</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {["name","role","email","phone","location","links"].map((key) => <input key={key} value={current.personal[key]} onChange={(e) => dispatch(updateResume({ personal: { ...current.personal, [key]: e.target.value } }))} className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-primary" />)}
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-black">Professional Summary</h3>
          <textarea value={current.summary} onChange={(e) => dispatch(updateResume({ summary: e.target.value }))} className="mt-4 min-h-28 w-full rounded-2xl border border-slate-200 p-4 outline-none focus:border-primary" />
          <Button className="mt-3" variant="ghost">Improve with AI</Button>
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between"><h3 className="font-black">Experience</h3><Button variant="ghost" className="px-3 py-2"><Plus size={16} /></Button></div>
          <div className="mt-4 space-y-3">{current.experience.map((job, i) => <div key={`${job.company}-${i}`} className="rounded-2xl border border-slate-200 p-4"><div className="mb-3 flex items-center justify-between"><GripVertical className="text-slate-400" /><div className="flex gap-2"><button onClick={() => dispatch(duplicateExperience(i))}><Copy size={16} /></button><button onClick={() => dispatch(deleteExperience(i))}><Trash2 size={16} /></button></div></div><input value={job.role} readOnly className="mb-2 w-full font-bold outline-none" /><p className="text-sm text-slate-500">{job.company} | {job.period}</p></div>)}</div>
        </Card>
        <Card className="p-5">
          <h3 className="font-black">Skills</h3>
          <div className="mt-4 flex flex-wrap gap-2">{current.skills.map((s) => <span key={s} className="rounded-full bg-blue-50 px-3 py-2 text-sm font-semibold text-primary">{s}</span>)}</div>
          <Button onClick={() => dispatch(addSkill("Prompt Engineering"))} className="mt-4" variant="ghost"><Plus size={16} /> Suggest Skill</Button>
        </Card>
        <Card className="p-5">
          <h3 className="font-black">Version History</h3>
          <div className="mt-4 space-y-2">{history.map((h) => <button key={h} className="flex w-full items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-left text-sm font-semibold"><Undo2 size={16} /> {h}</button>)}</div>
        </Card>
      </div>
      <div className="sticky top-24 h-fit">
        <div className="mb-3 flex justify-end gap-2"><Button variant="ghost"><Printer size={18} /> Print</Button><Button><Download size={18} /> PDF/DOCX</Button></div>
        <ResumePreview resume={current} template={selectedTemplate} />
      </div>
    </div>
  );
}
