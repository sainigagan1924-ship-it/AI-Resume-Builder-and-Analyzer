import { Outlet, Link } from "react-router-dom";

export default function AuthLayout() {
  return (
    <main className="grid min-h-screen bg-slate-50 lg:grid-cols-[1fr_.9fr]">
      <section className="relative hidden overflow-hidden bg-white p-12 lg:block">
        <div className="absolute inset-0 soft-grid opacity-60" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <Link to="/" className="text-xl font-black">ResumeAI</Link>
          <div>
            <p className="max-w-xl text-5xl font-black leading-tight">Turn career history into a polished hiring story.</p>
            <p className="mt-5 max-w-md text-lg leading-8 text-slate-600">Secure authentication, saved resumes, AI analysis, JD matching, and export flows in one premium workspace.</p>
          </div>
          <p className="text-sm text-slate-500">Built for launch-ready resume workflows.</p>
        </div>
      </section>
      <section className="grid place-items-center p-6"><Outlet /></section>
    </main>
  );
}
