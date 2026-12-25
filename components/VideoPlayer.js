"use client";

import { useState } from "react";

// Shows a thumbnail with a play button. When clicked, it loads the real video.
// Use ONE of these two ways:
//   1) Your own file:   <VideoPlayer src="/videos/x.mp4" poster="/images/x.svg" title="..." />
//   2) A YouTube video: <VideoPlayer youtubeId="48SV5euB44E" title="..." />
export default function VideoPlayer({ src, poster, youtubeId, title }) {
  const [playing, setPlaying] = useState(false);

  // For YouTube we use the video's own thumbnail (biggest size first)
  const [thumb, setThumb] = useState(
    youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg` : poster
  );

  function handleThumbLoad(e) {
    // If YouTube has no big thumbnail it sends a tiny placeholder: use the smaller one instead
    if (youtubeId && e.target.naturalWidth < 400) {
      setThumb(`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`);
    }
  }

  if (playing && youtubeId) {
    return (
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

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
      <img
        src={thumb}
        alt=""
        loading="lazy"
        onLoad={handleThumbLoad}
        onError={() => youtubeId && setThumb(`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`)}
        className="h-full w-full object-cover"
      />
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
