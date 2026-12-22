import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthShell } from "./Login";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({name:"",email:"",password:""});
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { await signup(form.name,form.email,form.password); navigate("/dashboard"); }
    catch (err) { setError(err.response?.data?.message || "Signup failed"); }
    finally { setBusy(false); }
  }

  return <AuthShell title="Create your Moodify" subtitle="Your music should match how you feel.">
    <form onSubmit={submit} className="space-y-4">
      {["name","email","password"].map(k=><label key={k} className="block text-sm capitalize text-zinc-400">{k}<input required minLength={k==="password"?8:2} type={k==="password"?"password":k==="email"?"email":"text"} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-purple-400/50"/></label>)}
      {error && <p className="rounded-xl bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
      <button disabled={busy} className="w-full rounded-xl bg-purple-500 px-4 py-3 font-semibold disabled:opacity-50">{busy?"Creating…":"Create account"}</button>
    </form>
    <p className="mt-5 text-center text-sm text-zinc-500">Already have an account? <Link to="/login" className="text-purple-300">Sign in</Link></p>
  </AuthShell>;
}
