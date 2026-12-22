import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen grid place-items-center bg-zinc-950 text-zinc-400">Loading Moodify…</div>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
