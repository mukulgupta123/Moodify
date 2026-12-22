import { Link } from "react-router-dom";
import { Music2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-zinc-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2 font-black tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-purple-500/15 text-purple-300"><Music2 size={20}/></span>
          <span>MOODIFY</span>
        </Link>
        <nav className="flex items-center gap-2 text-sm">
          {user ? (
            <>
              <Link className="rounded-lg px-3 py-2 text-zinc-300 hover:bg-white/5" to="/dashboard">Dashboard</Link>
              <button onClick={logout} className="rounded-lg border border-white/10 px-3 py-2 text-zinc-300 hover:bg-white/5">Logout</button>
            </>
          ) : (
            <>
              <Link className="rounded-lg px-3 py-2 text-zinc-300 hover:bg-white/5" to="/login">Login</Link>
              <Link className="rounded-lg bg-purple-500 px-4 py-2 font-semibold text-white hover:bg-purple-400" to="/signup">Get started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
