import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Camera, Mic, Music2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const features = [
  [BrainCircuit, "Smart mood detection", "Turn natural language and emotions into a simple music-ready mood."],
  [Mic, "Voice input", "Speak naturally and let the browser convert your voice into mood input."],
  [Camera, "Face & image", "Analyze expressions locally in your browser when you choose to use camera or image input."],
  [Music2, "YouTube discovery", "Search the official YouTube catalog through a protected backend integration."]
];

export default function Landing() {
  return (
    <div className="min-h-screen overflow-hidden bg-zinc-950">
      <Navbar />
      <section className="relative mx-auto max-w-7xl px-5 pb-20 pt-36 text-center">
        <div className="pointer-events-none absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[120px]" />
        <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}}>
          <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-200">
            <Sparkles size={15}/> AI-powered music discovery
          </div>
          <h1 className="mx-auto max-w-5xl text-5xl font-black tracking-tight sm:text-7xl">
            Feel The Mood.<br/><span className="gradient-text">Find The Music.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-zinc-400">
            Moodify understands your vibe through text, emoji, voice, images and facial expressions — then finds music that matches.
          </p>
          <div className="mt-9 flex justify-center gap-3">
            <Link to="/signup" className="flex items-center gap-2 rounded-xl bg-purple-500 px-5 py-3 font-semibold hover:bg-purple-400">Get Started <ArrowRight size={17}/></Link>
            <Link to="/login" className="rounded-xl border border-white/10 px-5 py-3 font-semibold text-zinc-300 hover:bg-white/5">Login</Link>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 pb-24 sm:grid-cols-2">
        {features.map(([Icon, title, text], i) => (
          <motion.div key={title} initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}
            className="glass rounded-3xl p-6">
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-purple-500/10 text-purple-300"><Icon/></div>
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-2 leading-7 text-zinc-500">{text}</p>
          </motion.div>
        ))}
      </section>
      <footer className="border-t border-white/5 py-8 text-center text-sm text-zinc-600">MOODIFY · Feel The Mood. Find The Music.</footer>
    </div>
  );
}
