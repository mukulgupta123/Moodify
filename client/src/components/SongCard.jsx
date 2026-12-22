import { ExternalLink, Heart, Play } from "lucide-react";

export default function SongCard({ song, favorite, onFavorite, onPlay }) {
  return (
    <article className="glass overflow-hidden rounded-2xl transition hover:-translate-y-0.5 hover:border-purple-400/20">
      <img src={song.thumbnail} alt="" className="aspect-video w-full object-cover" />
      <div className="p-4">
        <h3 className="line-clamp-2 font-semibold text-zinc-100" title={song.title}>{song.title}</h3>
        <p className="mt-1 truncate text-sm text-zinc-500">{song.channelTitle}</p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => onPlay(song)} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-500 px-3 py-2 text-sm font-semibold"><Play size={15}/> Play</button>
          <button onClick={() => onFavorite(song)} aria-label="Favorite" className={`grid w-10 place-items-center rounded-xl border ${favorite ? "border-pink-400/30 bg-pink-500/10 text-pink-300" : "border-white/10 text-zinc-400"}`}><Heart size={17} fill={favorite ? "currentColor" : "none"}/></button>
          <a href={song.url} target="_blank" rel="noreferrer" className="grid w-10 place-items-center rounded-xl border border-white/10 text-zinc-400"><ExternalLink size={17}/></a>
        </div>
      </div>
    </article>
  );
}
