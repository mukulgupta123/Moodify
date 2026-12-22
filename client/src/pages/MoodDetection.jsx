import { useState } from "react";
import { Search, Sparkles } from "lucide-react";
import api from "../services/api";
import MoodSelector from "../components/MoodSelector";
import VoiceInput from "../components/VoiceInput";
import ImageMoodDetector from "../components/ImageMoodDetector";
import FaceExpressionDetector from "../components/FaceExpressionDetector";
import MoodResult from "../components/MoodResult";
import { useNavigate } from "react-router-dom";

export default function MoodDetection() {
  const [text,setText]=useState("");
  const [result,setResult]=useState(null);
  const [busy,setBusy]=useState(false);
  const navigate=useNavigate();

  async function detectText(value=text) {
    if (!value.trim()) return;
    setBusy(true);
    try { const {data}=await api.post("/mood/detect",{text:value}); setResult(data); await save(data,value); }
    finally { setBusy(false); }
  }
  async function detectEmoji(emoji) {
    const {data}=await api.post("/mood/detect",{emoji}); setResult(data); await save(data,emoji);
  }
  async function save(data, summary="") {
    try { await api.post("/mood/history",{...data,inputSummary:summary}); } catch {}
  }
  function face(data) { setResult(data); save(data,"Facial expression"); }
  function goMusic() { if(result) navigate(`/recommendations?mood=${result.mood}`); }

  return <div className="mx-auto max-w-6xl space-y-7">
    <div><div className="text-sm text-purple-300">MOOD DETECTION</div><h1 className="mt-2 text-4xl font-black">How are you feeling?</h1><p className="mt-2 text-zinc-500">Choose any input. Moodify normalizes it into a music-ready mood.</p></div>

    <section className="glass rounded-3xl p-5">
      <MoodSelector selected={result?.mood} onSelect={m=>{const meta={happy:"😊",sad:"😢",chill:"😎",energetic:"⚡",romantic:"❤️",angry:"😡",stress:"😮‍💨",tired:"😴",nostalgic:"🕰️",study:"📚",party:"🎉",dreamy:"🌙"}; detectEmoji(meta[m]);}}/>
      <div className="mt-5 flex gap-3">
        <input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&detectText()} placeholder="I'm feeling low and heartbroken…" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-purple-400/40"/>
        <VoiceInput onText={v=>{setText(v);detectText(v)}}/>
        <button onClick={()=>detectText()} disabled={busy} className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-purple-500 disabled:opacity-50"><Search size={19}/></button>
      </div>
    </section>

    <div className="grid gap-5 lg:grid-cols-2">
      <ImageMoodDetector onDetected={face}/>
      <FaceExpressionDetector onDetected={face}/>
    </div>

    {result && <MoodResult result={result} onFindMusic={goMusic} onRedetect={()=>setResult(null)}/>}
    {!result && <div className="grid place-items-center rounded-3xl border border-dashed border-white/10 p-12 text-center text-zinc-600"><Sparkles className="mb-3"/><p>Your detected mood will appear here.</p></div>}
  </div>;
}
