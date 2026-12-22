import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <Navbar />
      <div className="mx-auto flex max-w-[1500px] pt-16">
        <Sidebar />
        <main className="min-w-0 flex-1 p-4 pb-24 md:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
