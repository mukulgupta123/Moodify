import { Link } from "react-router-dom";
import { ArrowRight, History, Heart, ScanFace } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import MoodSelector from "../components/MoodSelector";
import api from "../services/api";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const { user } = useAuth();
  const [history,setHistory]=useState([]);
  useEffect(()=>{api.get("/history").then(({data})=>setHistory(data.history)).catch(()=>{});},[]);
  return <div className="mx-auto max-w-7xl space-y-7">
    <div className="relative overflow-hidden rounded-3xl border border-purple-400/10 bg-gradient-to-br from-purple-500/15 via-zinc-900 to-zinc-950 p-7 md:p-10">
      <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl"/>
      <p className="text-sm text-purple-300">YOUR PERSONAL MUSIC SPACE</p>
      <h1 className="mt-3 text-4xl font-black sm:text-5xl">Hey {user?.name?.split(" ")[0]} 👋</h1>
      <p className="mt-3 max-w-xl text-zinc-400">How are you feeling today? Tell Moodify your vibe and discover music that fits.</p>
      <Link to="/mood" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-500 px-4 py-3 font-semibold">Detect my mood <ArrowRight size={17}/></Link>
    </div>
    <section className="glass rounded-3xl p-5">
      <div className="mb-4 flex items-center justify-between"><h2 className="font-bold">Quick moods</h2><Link to="/mood" className="text-sm text-purple-300">All detection methods</Link></div>
      <MoodSelector onSelect={m=>location.href=`/recommendations?mood=${m}`}/>
    </section>
    <div className="grid gap-4 md:grid-cols-3">
      <Stat icon={ScanFace} title="Detect mood" value="6 ways" href="/mood"/>
      <Stat icon={Heart} title="Favorites" value="Your saved songs" href="/favorites"/>
      <Stat icon={History} title="History" value={`${history.length} recent`} href="/history"/>
    </div>
  </div>;
}
function Stat({icon:Icon,title,value,href}){return <Link to={href} className="glass rounded-2xl p-5 hover:border-purple-400/20"><Icon className="text-purple-300"/><div className="mt-5 text-sm text-zinc-500">{title}</div><div className="mt-1 font-semibold">{value}</div></Link>}
