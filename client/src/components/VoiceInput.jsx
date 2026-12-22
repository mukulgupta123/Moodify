import { Mic, MicOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function VoiceInput({ onText, disabled }) {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const recognitionRef = useRef(null);

  useEffect(() => () => recognitionRef.current?.stop(), []);

  function start() {
    setError("");
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setError("Speech recognition is not supported in this browser.");
      return;
    }
    const recognition = new Recognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setListening(true);
    recognition.onresult = (e) => onText(e.results[0][0].transcript);
    recognition.onerror = () => setError("Microphone permission or recognition failed.");
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
  }

  function stop() { recognitionRef.current?.stop(); }

  return (
    <div>
      <button disabled={disabled} onClick={listening ? stop : start}
        className={`grid h-12 w-12 place-items-center rounded-xl border ${listening ? "border-red-400/40 bg-red-500/10 text-red-300" : "border-white/10 bg-white/5 text-zinc-200"}`}>
        {listening ? <MicOff size={19}/> : <Mic size={19}/>}
      </button>
      {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
    </div>
  );
}
