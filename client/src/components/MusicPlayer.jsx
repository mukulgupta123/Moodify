import { X } from "lucide-react";

export default function MusicPlayer({ song, onClose }) {
  if (!song) return null;
  return (
    <div className="fixed bottom-4 right-4 z-50 w-[min(420px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl">
      <div className="flex items-center justify-between px-3 py-2">
        <span className="truncate pr-3 text-xs text-zinc-300">{song.title}</span>
        <button onClick={onClose} className="text-zinc-500 hover:text-white" aria-label="Close player"><X size={17}/></button>
      </div>
      <div className="aspect-video bg-black">
        <iframe
          title={song.title}
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${song.videoId}?autoplay=1&rel=0`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
