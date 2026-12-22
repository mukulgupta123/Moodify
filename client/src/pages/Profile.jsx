import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Profile(){
  const {user,setUser}=useAuth(); const [name,setName]=useState(user?.name||""); const [saved,setSaved]=useState(false);
  async function save(){const {data}=await api.patch("/users/me",{name});setUser(data.user);setSaved(true);setTimeout(()=>setSaved(false),1500);}
  return <div className="mx-auto max-w-2xl space-y-7"><div><div className="text-sm text-purple-300">ACCOUNT</div><h1 className="mt-2 text-4xl font-black">Profile</h1></div>
    <div className="glass rounded-3xl p-6 space-y-5"><label className="block text-sm text-zinc-400">Name<input value={name} onChange={e=>setName(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white"/></label>
    <div><div className="text-sm text-zinc-400">Email</div><div className="mt-2 rounded-xl bg-white/5 px-4 py-3 text-zinc-500">{user?.email}</div></div>
    <button onClick={save} className="rounded-xl bg-purple-500 px-4 py-3 font-semibold">{saved?"Saved ✓":"Save profile"}</button></div>
  </div>
}
