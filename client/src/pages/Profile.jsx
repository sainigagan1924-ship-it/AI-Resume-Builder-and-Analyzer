import { QRCodeSVG } from "qrcode.react";
import { useSelector } from "react-redux";
import { Card, Button } from "../components/ui";

export default function Profile() {
  const user = useSelector((s) => s.auth.user);
  return <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]"><Card className="p-6"><div className="grid h-24 w-24 place-items-center rounded-3xl primary-gradient text-3xl font-black text-white">{user.name[0]}</div><h2 className="mt-5 text-3xl font-black">{user.name}</h2><p className="mt-2 text-slate-500">{user.email}</p><p className="mt-4 inline-flex rounded-full bg-blue-50 px-4 py-2 font-bold text-primary">{user.plan} subscription</p><Button className="mt-6 w-full justify-center">Update Profile</Button></Card><Card className="p-6"><h3 className="text-xl font-black">Resume Share Link</h3><p className="mt-2 text-slate-500">Publish a protected portfolio-style resume and share via QR code.</p><div className="mt-6 inline-block rounded-3xl border border-slate-200 bg-white p-4"><QRCodeSVG value="https://resumeai.example/share/demo" size={160} /></div><div className="mt-6 grid gap-3 md:grid-cols-2"><div className="rounded-2xl bg-slate-50 p-4"><b>Saved Resumes</b><p className="text-3xl font-black">12</p></div><div className="rounded-2xl bg-slate-50 p-4"><b>Preferences</b><p className="mt-2 text-slate-500">PDF default, public links disabled</p></div></div></Card></div>;
}
