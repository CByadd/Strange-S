import React, { useState, useRef, useEffect } from "react";

// Expiration Cutoff: 16-11-2026 at 09:00 AM IST
const EXPIRY_TIME = new Date("2026-11-16T09:00:00+05:30").getTime();

const formatTime = (secs) => {
  if (!isFinite(secs) || secs < 0) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
};

export default function MinimalPlayer() {
  const audioRef = useRef(null);
  const [isExpired, setIsExpired] = useState(() => Date.now() >= EXPIRY_TIME);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);

  // Monitor expiration cutoff
  useEffect(() => {
    const checkExpiry = () => {
      const expired = Date.now() >= EXPIRY_TIME;
      setIsExpired(expired);

      if (expired) {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.removeAttribute("src");
          audioRef.current.load();
        }
        setIsPlaying(false);
      }
    };

    checkExpiry();
    const timer = setInterval(checkExpiry, 1000);
    return () => clearInterval(timer);
  }, []);

  const togglePlay = () => {
    if (isExpired) return;
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (newVal) => {
    if (isExpired || !audioRef.current) return;
    audioRef.current.currentTime = newVal;
    setCurrentTime(newVal);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="min-h-[100dvh] w-full flex items-center justify-center bg-zinc-950 text-zinc-100 p-4 select-none"
    >
      <div className="w-full max-w-sm bg-zinc-900/90 border border-zinc-800 rounded-2xl p-7 shadow-2xl text-center">
        {/* Track Icon & Title */}
        <div className="text-3xl mb-3">🍂</div>
        <h1 className="text-lg font-medium text-white tracking-tight">For You</h1>
        <p className="text-xs text-zinc-400 mt-0.5">Audio Clip</p>
        <p className="text-xs text-zinc-400 mt-0.5">Dont Reply Please, Dont waste your time & emotion
          -begging you
        </p>

        {/* Status */}
        <div className="my-6">
          {isExpired ? (
            <p className="text-xs text-rose-400 bg-rose-950/40 border border-rose-800/40 py-2 px-3 rounded-lg inline-block">
              Expired at 9:00 AM, 16 Nov 2026
            </p>
          ) : (
            <p className="text-xs text-zinc-400 font-mono">
              Available until 9:00 AM
            </p>
          )}
        </div>

        {/* Scrubber Progress Bar */}
        <div className="space-y-1.5 mb-6">
          <div className="relative w-full h-6 flex items-center group touch-none cursor-pointer">
            {/* Background Track */}
            <div className="absolute inset-x-0 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-[width] duration-75 ${
                  isExpired ? "bg-zinc-600" : "bg-white"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Visible Thumb indicator */}
            {!isExpired && (
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-md pointer-events-none transition-transform group-hover:scale-125"
                style={{ left: `${Math.min(Math.max(progress, 0), 100)}%` }}
              />
            )}

            {/* Interactive Range Input overlay */}
            <input
              type="range"
              min={0}
              max={duration > 0 ? duration : 100}
              step="0.1"
              value={currentTime}
              disabled={isExpired || duration === 0}
              onMouseDown={() => setIsScrubbing(true)}
              onTouchStart={() => setIsScrubbing(true)}
              onInput={(e) => {
                const val = Number(e.target.value);
                setCurrentTime(val);
                if (audioRef.current) {
                  audioRef.current.currentTime = val;
                }
              }}
              onChange={(e) => {
                const val = Number(e.target.value);
                handleSeek(val);
                setIsScrubbing(false);
              }}
              onMouseUp={() => setIsScrubbing(false)}
              onTouchEnd={() => setIsScrubbing(false)}
              aria-label="Seek audio"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed z-20"
            />
          </div>

          <div className="flex justify-between text-[11px] font-mono text-zinc-500">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Simple Play / Pause Button */}
        <div className="flex justify-center items-center">
          <button
            type="button"
            disabled={isExpired}
            onClick={togglePlay}
            aria-label={isExpired ? "Expired" : isPlaying ? "Pause" : "Play"}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition active:scale-95 ${
              isExpired
                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                : "bg-white text-zinc-950 hover:bg-zinc-200 cursor-pointer shadow-lg"
            }`}
          >
            {isExpired ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            ) : isPlaying ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z" />
              </svg>
            ) : (
              <svg className="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* HTML5 Audio element - completely unloaded when expired */}
      {!isExpired && (
        <audio
          ref={audioRef}
          src="/clip.mp3"
          preload="auto"
          controlsList="nodownload"
          onTimeUpdate={(e) => {
            if (!isScrubbing) {
              setCurrentTime(e.target.currentTime);
            }
          }}
          onLoadedMetadata={(e) => {
            if (isFinite(e.target.duration) && e.target.duration > 0) {
              setDuration(e.target.duration);
            }
          }}
          onDurationChange={(e) => {
            if (isFinite(e.target.duration) && e.target.duration > 0) {
              setDuration(e.target.duration);
            }
          }}
          onCanPlay={(e) => {
            if (isFinite(e.target.duration) && e.target.duration > 0 && duration === 0) {
              setDuration(e.target.duration);
            }
          }}
          onEnded={() => setIsPlaying(false)}
        />
      )}
    </div>
  );
}
