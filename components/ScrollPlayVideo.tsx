"use client";

import { useEffect, useRef } from "react";

export default function ScrollPlayVideo({ src, title }: { src: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && document.visibilityState === "visible") {
          void video.play().catch(() => {
            // Browser autoplay policies may defer playback until the next user interaction.
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(video);

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") video.pause();
      else {
        const rect = video.getBoundingClientRect();
        const visible = rect.bottom > 0 && rect.top < window.innerHeight;
        if (visible) void video.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      video.pause();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      title={title}
      muted
      loop
      playsInline
      controls
      preload="metadata"
      aria-label={title}
    />
  );
}
