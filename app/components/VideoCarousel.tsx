"use client";

import { useState } from "react";

type Video = { id: string; title: string };

export default function VideoCarousel({ videos }: { videos: Video[] }) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + videos.length) % videos.length);
  const next = () => setCurrent((c) => (c + 1) % videos.length);

  const video = videos[current];

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-[280px]">
      {/* Video with side arrows */}
      <div className="flex items-center gap-3 w-full justify-center">
        {videos.length > 1 && (
          <button
            onClick={prev}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-colors flex-shrink-0"
            aria-label="Previous video"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        <div className="flex flex-col items-center gap-3 bg-black/40 backdrop-blur-sm rounded-3xl p-4 border border-white/10 flex-1">
          <div className="rounded-2xl overflow-hidden shadow-2xl w-full" style={{ aspectRatio: "9/16" }}>
            <iframe
              key={video.id}
              src={`https://www.youtube.com/embed/${video.id}`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
          <p className="text-white/70 text-xs text-center">{video.title}</p>
        </div>

        {videos.length > 1 && (
          <button
            onClick={next}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-colors flex-shrink-0"
            aria-label="Next video"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      {/* Dot indicators */}
      {videos.length > 1 && (
        <div className="flex gap-2">
          {videos.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === current ? "bg-[#e85d04]" : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to video ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
