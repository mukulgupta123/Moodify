import { useEffect, useState } from "react";
import api from "../services/api";
import { moodByKey } from "../utils/moods";

export default function History(){
  const [items,setItems]=useState([]);
  useEffect(()=>{api.get("/history").then(({data})=>setItems(data.history)).catch(()=>{});},[]);
  return <div className="mx-auto max-w-4xl space-y-7"><div><div className="text-sm text-purple-300">MOOD JOURNAL</div><h1 className="mt-2 text-4xl font-black">History</h1></div>
  <div className="space-y-3">{items.map(x=>{const m=moodByKey[x.mood]||moodByKey.chill;return <div key={x._id} className="glass flex items-center gap-4 rounded-2xl p-4"><div className="grid h-12 w-12 place-items-center rounded-xl bg-purple-500/10 text-2xl">{m.emoji}</div><div className="min-w-0 flex-1"><div className="font-semibold">{m.label}</div><div className="text-sm text-zinc-500">{x.source} · {Math.round(x.confidence*100)}% · {x.inputSummary}</div></div><time className="text-xs text-zinc-600">{new Date(x.createdAt).toLocaleDateString()}</time></div>})}</div>
  {!items.length&&<div className="rounded-3xl border border-dashed border-white/10 p-12 text-center text-zinc-500">Your mood detections will appear here.</div>}
  </div>
}
