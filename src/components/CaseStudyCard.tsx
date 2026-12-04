"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { CaseStudy } from "@/data/case-studies";

type CaseStudyCardProps = {
  study: CaseStudy;
  className?: string;
  delay?: number;
};

export default function CaseStudyCard({ study, className = "", delay = 0 }: CaseStudyCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      // If the browser still blocks playback, the poster frame stays visible.
    });
  }, []);

  return (
    <Link
      href={`/case-studies/${study.slug}`}
      aria-label={`View ${study.client} case study`}
      className={`fade-up group block text-left ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative aspect-video overflow-hidden bg-gray-200">
        <video
          ref={videoRef}
          src={study.video}
          poster={study.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 md:group-hover:scale-[1.03]"
        />

        <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-base font-medium text-white transition-all duration-300 md:bg-transparent md:text-2xl md:opacity-0 md:group-hover:bg-black/30 md:group-hover:opacity-100 md:group-focus-visible:bg-black/30 md:group-focus-visible:opacity-100">
          View detail.
        </span>
      </div>

      <div className="mt-2 text-xs md:mt-3 md:text-base">{study.client}</div>
    </Link>
  );
}