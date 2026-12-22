import * as faceapi from "face-api.js";
import { Camera, CameraOff, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { moodFromFace } from "../utils/moods";

const MODEL_URL = "https://justadudewhohacks.github.io/face-api.js/models";

export default function FaceExpressionDetector({ onDetected }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const timerRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [expression, setExpression] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [message, setMessage] = useState("");

  async function loadModels() {
    setStatus("loading");
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
      faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
    ]);
  }

  async function start() {
    try {
      setMessage("");
      await loadModels();
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      setStatus("running");
      timerRef.current = setInterval(detect, 1200);
    } catch {
      setStatus("idle");
      setMessage("Camera unavailable or permission was denied.");
    }
  }

  async function detect() {
    if (!videoRef.current || videoRef.current.readyState < 2) return;
    const result = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions();
    if (!result) {
      setMessage("No clear face detected.");
      return;
    }
    const best = Object.entries(result.expressions).sort((a,b) => b[1] - a[1])[0];
    const [name, score] = best;
    setExpression(name);
    setConfidence(score);
    setMessage("");
    onDetected({ mood: moodFromFace(name), confidence: score, source: "face" });
  }

  function stop() {
    clearInterval(timerRef.current);
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setStatus("idle");
  }

  useEffect(() => () => stop(), []);

  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="relative aspect-video bg-black">
        <video ref={videoRef} autoPlay muted playsInline className="h-full w-full object-cover" />
        {status === "loading" && <div className="absolute inset-0 grid place-items-center bg-black/60"><LoaderCircle className="animate-spin text-purple-300"/></div>}
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          {status !== "running" ? (
            <button onClick={start} className="flex items-center gap-2 rounded-xl bg-purple-500 px-4 py-3 font-semibold"><Camera size={18}/> Start Camera</button>
          ) : (
            <button onClick={stop} className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3"><CameraOff size={18}/> Stop Camera</button>
          )}
          {expression && <span className="rounded-xl bg-white/5 px-3 py-3 text-sm text-zinc-300">{expression} · {Math.round(confidence*100)}%</span>}
        </div>
        {message && <p className="mt-3 text-sm text-zinc-400">{message}</p>}
        <p className="mt-3 text-xs text-zinc-500">Camera starts only after you click Start Camera. Processing is local in the browser.</p>
      </div>
    </div>
  );
}
