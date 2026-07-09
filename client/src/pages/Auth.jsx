import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { Mail, Lock, User } from "lucide-react";
import { Button, Card } from "../components/ui";
import { login } from "../store/store";

export default function Auth({ mode }) {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const title = mode === "register" ? "Create account" : mode === "forgot" ? "Reset password" : "Welcome back";
  const onSubmit = (data) => {
    dispatch(login({ token: "demo-token", user: { name: data.name || "Demo Founder", email: data.email || "founder@resumeai.com", plan: "Pro" } }));
    navigate("/dashboard");
  };
  return (
    <Card className="w-full max-w-md p-7">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-black">{title}</h1>
        <p className="mt-2 text-slate-500">{mode === "forgot" ? "We will send a secure recovery link." : "Use demo credentials or your real account once the API is configured."}</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4">
          {mode === "register" && <Field icon={User} placeholder="Full name" {...register("name")} />}
          <Field icon={Mail} placeholder="Email address" type="email" {...register("email")} />
          {mode !== "forgot" && <Field icon={Lock} placeholder="Password" type="password" {...register("password")} />}
          {mode === "login" && <div className="flex items-center justify-between text-sm"><label className="flex gap-2"><input type="checkbox" /> Remember me</label><Link className="font-semibold text-primary" to="/forgot-password">Forgot?</Link></div>}
          <Button className="w-full justify-center">{mode === "forgot" ? "Send reset link" : "Continue"}</Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">{mode === "login" ? "No account?" : "Already registered?"} <Link className="font-bold text-primary" to={mode === "login" ? "/register" : "/login"}>{mode === "login" ? "Create one" : "Sign in"}</Link></p>
      </motion.div>
    </Card>
  );
}

function Field({ icon: Icon, ...props }) {
  return <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 focus-within:border-primary"><Icon className="text-slate-400" size={18} /><input className="w-full outline-none" {...props} /></label>;
}
