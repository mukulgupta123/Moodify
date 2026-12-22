import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Settings(){
  const {user,setUser}=useAuth();
  const [prefs,setPrefs]=useState(user?.preferences||{language:"Hindi",genre:"Bollywood",energy:"Medium"});
  const [saved,setSaved]=useState(false);
  useEffect(()=>setPrefs(user?.preferences||prefs),[user]);
  async function save(){const {data}=await api.patch("/users/me",{preferences:prefs});setUser(data.user);setSaved(true);setTimeout(()=>setSaved(false),1500);}
  return <div className="mx-auto max-w-2xl space-y-7"><div><div className="text-sm text-purple-300">PERSONALIZATION</div><h1 className="mt-2 text-4xl font-black">Settings</h1></div>
  <div className="glass space-y-5 rounded-3xl p-6">{[["language",["Hindi","English","Punjabi","Instrumental","Mixed"]],["genre",["Bollywood","Pop","Lo-fi","Rock","Hip-hop","Classical","Indie","EDM","Acoustic"]],["energy",["Low","Medium","High"]]].map(([key,options])=><label key={key} className="block text-sm capitalize text-zinc-400">{key}<select value={prefs[key]} onChange={e=>setPrefs({...prefs,[key]:e.target.value})} className="mt-2 w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-white">{options.map(o=><option key={o}>{o}</option>)}</select></label>)}<button onClick={save} className="rounded-xl bg-purple-500 px-4 py-3 font-semibold">{saved?"Saved ✓":"Save preferences"}</button></div>
  </div>
}
