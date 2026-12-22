import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { await login(form.email, form.password); navigate(location.state?.from || "/dashboard"); }
    catch (err) { setError(err.response?.data?.message || "Login failed"); }
    finally { setBusy(false); }
  }

  return <AuthShell title="Welcome back" subtitle="Pick up where your mood left off.">
    <form onSubmit={submit} className="space-y-4">
      <Field label="Email" type="email" value={form.email} onChange={v=>setForm({...form,email:v})}/>
      <Field label="Password" type="password" value={form.password} onChange={v=>setForm({...form,password:v})}/>
      {error && <p className="rounded-xl bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
      <button disabled={busy} className="w-full rounded-xl bg-purple-500 px-4 py-3 font-semibold disabled:opacity-50">{busy ? "Signing in…" : "Sign in"}</button>
    </form>
    <p className="mt-5 text-center text-sm text-zinc-500">New here? <Link to="/signup" className="text-purple-300">Create an account</Link></p>
  </AuthShell>;
}

function Field({label,type,value,onChange}) {
  return <label className="block text-sm text-zinc-400">{label}<input required type={type} value={value} onChange={e=>onChange(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-purple-400/50"/></label>;
}

export function AuthShell({title, subtitle, children}) {
  return <div className="min-h-screen bg-zinc-950 px-5 pt-24"><div className="mx-auto max-w-md">
    <Link to="/" className="text-sm font-bold text-purple-300">← MOODIFY</Link>
    <div className="glass mt-8 rounded-3xl p-7"><h1 className="text-3xl font-black">{title}</h1><p className="mt-2 text-zinc-500">{subtitle}</p><div className="mt-7">{children}</div></div>
  </div></div>;
}
