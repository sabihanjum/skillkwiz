"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function AboutVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video && video.currentTime === 0 && video.duration > 0.5) {
      video.currentTime = 0.5;
    }
  };

  const handlePlayClick = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg bg-black aspect-video max-w-4xl mx-auto">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        controls
        preload="metadata"
        playsInline
        src="/images/aboutpage/about_video.mp4#t=0.5"
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        Your browser does not support the video tag.
      </video>

      {!isPlaying && (
        <button
          type="button"
          onClick={handlePlayClick}
          aria-label="Play SkillKwiz video"
          className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/25 transition-colors group"
        >
          <span className="w-16 h-16 sm:w-20 sm:h-20 bg-[#00418d] group-hover:bg-[#f73e5d] rounded-full flex items-center justify-center shadow-xl transition-all group-hover:scale-105">
            <Play className="w-8 h-8 sm:w-9 sm:h-9 text-white fill-white ml-1" />
          </span>
        </button>
      )}
    </div>
  );
}
