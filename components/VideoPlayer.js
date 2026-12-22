"use client";

import { useState } from "react";

// Shows a thumbnail (poster) with a play button.
// When clicked, it swaps to the real video and starts playing.
//   src    = the video file, e.g. "/videos/showcase.mp4"
//   poster = the thumbnail image, e.g. "/images/video-showcase.svg"
//   title  = short description (for screen readers)
export default function VideoPlayer({ src, poster, title }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return <video src={src} controls autoPlay playsInline className="h-full w-full object-cover" />;
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group relative block h-full w-full cursor-pointer"
    >
      <img src={poster} alt="" className="h-full w-full object-cover" />
      <span className="absolute inset-0 bg-night/20 transition group-hover:bg-night/5" />
      <span className="absolute inset-0 flex items-center justify-center">
        {/* pulsing ring */}
        <span className="absolute h-20 w-20 animate-ping rounded-full bg-white/40" />
        <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-glacier shadow-xl transition duration-300 group-hover:scale-110">
          <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-8 w-8" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
}