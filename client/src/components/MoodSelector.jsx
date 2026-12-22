import { moods } from "../utils/moods";

export default function MoodSelector({ onSelect, selected }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
      {moods.map((m) => (
        <button key={m.key} onClick={() => onSelect(m.key)}
          className={`shrink-0 rounded-xl border px-3 py-2 text-sm transition ${selected === m.key ? "border-purple-400/50 bg-purple-500/15 text-purple-200" : "border-white/10 bg-white/[.03] text-zinc-300 hover:bg-white/[.06]"}`}>
          {m.emoji} {m.label}
        </button>
      ))}
    </div>
  );
}
