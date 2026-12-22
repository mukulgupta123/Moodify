import * as faceapi from "face-api.js";
import { ImagePlus, LoaderCircle } from "lucide-react";
import { useRef, useState } from "react";
import { moodFromFace } from "../utils/moods";

const MODEL_URL = "https://justadudewhohacks.github.io/face-api.js/models";

export default function ImageMoodDetector({ onDetected }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function analyze(file) {
    if (!file) return;
    setBusy(true); setMessage("");
    const url = URL.createObjectURL(file);
    setPreview(url);
    try {
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
      ]);
      const image = await faceapi.fetchImage(url);
      const result = await faceapi.detectSingleFace(image, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions();
      if (!result) {
        setMessage("No clear facial expression detected. Try another photo.");
        return;
      }
      const [expression, score] = Object.entries(result.expressions).sort((a,b) => b[1]-a[1])[0];
      onDetected({ mood: moodFromFace(expression), confidence: score, source: "image" });
    } catch {
      setMessage("Could not load the local emotion model. Check your internet connection and try again.");
    } finally {
      setBusy(false);
      URL.revokeObjectURL(url);
    }
  }

  return (
    <div className="glass rounded-3xl p-5">
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => analyze(e.target.files?.[0])}/>
      <button onClick={() => inputRef.current?.click()} className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3 text-sm hover:bg-white/10">
        {busy ? <LoaderCircle size={18} className="animate-spin"/> : <ImagePlus size={18}/>} Upload a photo
      </button>
      {preview && <img src={preview} alt="Selected face" className="mt-4 max-h-64 w-full rounded-2xl object-cover" />}
      {message && <p className="mt-3 text-sm text-zinc-400">{message}</p>}
    </div>
  );
}
