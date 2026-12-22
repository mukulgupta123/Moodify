import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import SongCard from "../components/SongCard";
import MusicPlayer from "../components/MusicPlayer";
import { moodByKey } from "../utils/moods";
import { useAuth } from "../context/AuthContext";

export default function Recommendations() {
  const [params] = useSearchParams();
  const { user } = useAuth();
  const [mood,setMood]=useState(params.get("mood")||"happy");
  const [songs,setSongs]=useState([]);
  const [favorites,setFavorites]=useState([]);
  const [player,setPlayer]=useState(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");

  const prefs = user?.preferences || {language:"Hindi",genre:"Bollywood",energy:"Medium"};

  async function search() {
    setBusy(true); setError("");
    try { const {data}=await api.get("/music/search",{params:{mood,...prefs}}); setSongs(data.songs); }
    catch(e) { setError(e.response?.data?.message||"Could not search music"); }
    finally { setBusy(false); }
  }

  useEffect(()=>{ api.get("/favorites").then(({data})=>setFavorites(data.favorites.map(x=>x.videoId))).catch(()=>{}); },[]);
  useEffect(()=>{ search(); },[mood]);

  async function toggle(song) {
    if(favorites.includes(song.videoId)){ await api.delete(`/favorites/${song.videoId}`); setFavorites(favorites.filter(id=>id!==song.videoId)); }
    else { await api.post("/favorites",song); setFavorites([...favorites,song.videoId]); }
  }

  const meta = moodByKey[mood] || moodByKey.happy;
  return <div className="mx-auto max-w-7xl space-y-7">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><div className="text-sm text-purple-300">MUSIC DISCOVERY</div><h1 className="mt-2 text-4xl font-black">{meta.emoji} {meta.label} music</h1><p className="mt-2 text-zinc-500">Searches YouTube through Moodify's protected backend.</p></div>
      <select value={mood} onChange={e=>setMood(e.target.value)} className="rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-sm">{Object.values(moodByKey).map(x=><option key={x.label} value={x.label.toLowerCase()}>{x.emoji} {x.label}</option>)}</select>
    </div>
    {error && <div className="rounded-2xl border border-red-400/10 bg-red-500/10 p-4 text-red-200">{error}</div>}
    {busy ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{Array.from({length:8}).map((_,i)=><div key={i} className="animate-pulse rounded-2xl bg-white/5"><div className="aspect-video"/><div className="h-24"/></div>)}</div>
      : songs.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{songs.map(song=><SongCard key={song.videoId} song={song} favorite={favorites.includes(song.videoId)} onFavorite={toggle} onPlay={setPlayer}/>)}</div>
      : <div className="rounded-3xl border border-dashed border-white/10 p-12 text-center text-zinc-500">No results found.</div>}
    <MusicPlayer song={player} onClose={()=>setPlayer(null)}/>
  </div>;
}
