import { useEffect, useState } from "react";
import api from "../services/api";
import SongCard from "../components/SongCard";
import MusicPlayer from "../components/MusicPlayer";

export default function Favorites(){
  const [songs,setSongs]=useState([]); const [player,setPlayer]=useState(null);
  async function load(){const {data}=await api.get("/favorites");setSongs(data.favorites);}
  useEffect(()=>{load()},[]);
  async function remove(song){await api.delete(`/favorites/${song.videoId}`);setSongs(songs.filter(x=>x.videoId!==song.videoId));}
  return <div className="mx-auto max-w-7xl space-y-7"><div><div className="text-sm text-purple-300">YOUR LIBRARY</div><h1 className="mt-2 text-4xl font-black">Favorites</h1></div>
    {songs.length?<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{songs.map(s=><SongCard key={s.videoId} song={s} favorite onFavorite={remove} onPlay={setPlayer}/>)}</div>:<div className="rounded-3xl border border-dashed border-white/10 p-12 text-center text-zinc-500">No favorites yet. Save songs from recommendations.</div>}
    <MusicPlayer song={player} onClose={()=>setPlayer(null)}/>
  </div>
}
