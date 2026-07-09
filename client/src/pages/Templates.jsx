import { useDispatch, useSelector } from "react-redux";
import { Check } from "lucide-react";
import { templates } from "../lib/data";
import { setTemplate } from "../store/store";
import { Button, Card } from "../components/ui";
import ResumePreview from "../components/ResumePreview";

export default function Templates() {
  const dispatch = useDispatch();
  const { current, selectedTemplate } = useSelector((s) => s.resume);
  return (
    <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
      <div><h2 className="text-3xl font-black">Resume Templates</h2><p className="mt-2 text-slate-500">Switch instantly across five polished ATS-friendly formats.</p><div className="mt-6 space-y-4">{templates.map((t) => <Card key={t.id} className="p-5"><div className="flex items-center justify-between"><div><div className="flex items-center gap-3"><span className="h-4 w-4 rounded-full" style={{ background: t.accent }} /><h3 className="text-xl font-black">{t.name}</h3></div><p className="mt-2 text-sm leading-6 text-slate-500">{t.tone}</p></div>{selectedTemplate === t.id && <Check className="text-emerald-500" />}</div><Button onClick={() => dispatch(setTemplate(t.id))} className="mt-4 w-full justify-center" variant={selectedTemplate === t.id ? "primary" : "ghost"}>{selectedTemplate === t.id ? "Active" : "Use template"}</Button></Card>)}</div></div>
      <ResumePreview resume={current} template={selectedTemplate} />
    </div>
  );
}
