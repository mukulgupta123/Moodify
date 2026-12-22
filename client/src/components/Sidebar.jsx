import { NavLink } from "react-router-dom";
import { Home, ScanFace, ListMusic, Heart, History, User, Settings } from "lucide-react";

const links = [
  ["/dashboard", Home, "Dashboard"],
  ["/mood", ScanFace, "Detect mood"],
  ["/recommendations", ListMusic, "Music"],
  ["/favorites", Heart, "Favorites"],
  ["/history", History, "History"],
  ["/profile", User, "Profile"],
  ["/settings", Settings, "Settings"]
];

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/5 bg-zinc-950/70 p-4 md:block">
      <div className="sticky top-24 space-y-2">
        {links.map(([to, Icon, label]) => (
          <NavLink key={to} to={to} className={({isActive}) =>
            `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${isActive ? "bg-purple-500/15 text-purple-200" : "text-zinc-400 hover:bg-white/5 hover:text-white"}`
          }>
            <Icon size={18}/>{label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
