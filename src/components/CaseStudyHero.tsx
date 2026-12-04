"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/Button";

type CaseStudyHeroProps = {
  src: string;
  poster: string;
  profileHref: string;
};

export default function CaseStudyHero({ src, poster, profileHref }: CaseStudyHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // Browsers allow autoplay only when muted, so set it before playing
    video.muted = true;
    video.play().catch(() => {
      // If playback is blocked, the poster and controls remain visible.
    });
  }, []);

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="aspect-video w-full overflow-hidden rounded-xl bg-gray-200 md:aspect-[2/1]">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          playsInline
          preload="metadata"
          controls
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex gap-2">
        <Button href={profileHref} variant="secondary" newTab>
          View Profile
        </Button>
        <button
          type="button"
          onClick={toggleSound}
          className="inline-flex h-9 min-w-[110px] items-center justify-center rounded-md bg-gray-200 px-4 text-sm font-medium text-black transition-opacity hover:opacity-80"
        >
          {muted ? "Sound On" : "Sound Off"}
        </button>
      </div>
    </div>
  );
}