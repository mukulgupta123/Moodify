import { motion } from "framer-motion";
import { moodByKey } from "../utils/moods";

export default function MoodResult({ result, onFindMusic, onRedetect }) {
  if (!result) return null;
  const meta = moodByKey[result.mood] || moodByKey.chill;
  return (
    <motion.div initial={{opacity:0, y:12}} animate={{opacity:1,y:0}}
      className="glass rounded-3xl p-6 shadow-glow">
      <div className="text-sm text-zinc-400">Your mood</div>
      <div className="mt-3 flex items-center gap-4">
        <div className="grid h-20 w-20 place-items-center rounded-2xl bg-purple-500/10 text-5xl">{meta.emoji}</div>
        <div>
          <div className="text-3xl font-black uppercase tracking-tight">{meta.label}</div>
          <div className="mt-1 text-sm text-zinc-400">Confidence: {Math.round(result.confidence * 100)}% · Source: {result.source}</div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button onClick={onFindMusic} className="rounded-xl bg-purple-500 px-4 py-3 font-semibold hover:bg-purple-400">Find My Music</button>
        <button onClick={onRedetect} className="rounded-xl border border-white/10 px-4 py-3 text-zinc-300 hover:bg-white/5">Re-detect</button>
      </div>
    </motion.div>
  );
}
