"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function HomeVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [poster, setPoster] = useState("");
  const [started, setStarted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const captureFrame = () => {
      if (!video.videoWidth || !video.videoHeight) return;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d");
      if (!context) return;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      try {
        setPoster(canvas.toDataURL("image/jpeg", 0.86));
      } catch {
        /* The visible frame is still the thumbnail if canvas export is blocked. */
      }
      video.pause();
    };

    const seekAndCapture = () => {
      const target = Number.isFinite(video.duration)
        ? Math.min(0.5, Math.max(video.duration / 8, 0.1))
        : 0.5;
      if (video.readyState >= 2 && Math.abs(video.currentTime - target) < 0.05) {
        captureFrame();
        return;
      }
      const onSeeked = () => captureFrame();
      video.addEventListener("seeked", onSeeked, { once: true });
      try {
        video.currentTime = target;
      } catch {
        captureFrame();
      }
    };

    if (video.readyState >= 2) {
      seekAndCapture();
    } else {
      video.addEventListener("loadeddata", seekAndCapture, { once: true });
    }
  }, []);

  const play = async () => {
    const video = videoRef.current;
    if (!video) return;
    setError("");
    try {
      await video.play();
      setStarted(true);
    } catch {
      setError("Press play again to start the video.");
    }
  };

  return (
    <section className="bg-white px-4 pb-2 pt-4 md:px-6" aria-label="SkillKwiz video">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-[#f4f7fb] shadow-md">
        <div className="relative aspect-video w-full">
          <video
            ref={videoRef}
            className="h-full w-full bg-black object-contain"
            poster={poster || undefined}
            playsInline
            preload="auto"
            controls={started}
            onError={() => setError("The video file could not be loaded.")}
          >
            <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          </video>

          {!started && (
            <button
              type="button"
              onClick={play}
              className="absolute inset-0 flex items-center justify-center bg-black/15"
              aria-label="Play SkillKwiz video"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00418d] text-white shadow-lg">
                <Play className="ml-1 h-8 w-8 fill-white" />
              </span>
            </button>
          )}

          {error && (
            <p className="absolute bottom-3 left-3 right-3 rounded bg-black/70 px-3 py-2 text-sm text-white">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
