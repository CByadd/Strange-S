import { useRef, useState } from "react";

const TRACK = {
  title: "For You",
  artist: "Srini",
  art: "🍂",
  src: "/for-you.mp3",
};

// floating background confetti — fixed seeds so they stay put across re-renders
const FLOATERS = ["💗", "✨", "🎀", "🫧", "💫", "🌸", "🎧", "💕"].map((emoji, i) => ({
  emoji,
  left: `${(i * 13 + 5) % 95}%`,
  delay: `${i * 1.8}s`,
  size: `${1 + (i % 3) * 0.4}rem`,
}));

// leaves drifting inside the album art
const FALLING = ["🍂", "🍁", "🌿", "🍃", "🍂", "🍁"].map((emoji, i) => ({
  emoji,
  left: `${8 + i * 15}%`,
  delay: `${i * 1.1}s`,
  size: `${0.85 + (i % 3) * 0.35}rem`,
}));

const fmt = (s) =>
  isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";

// inline icons — no icon package for five glyphs
const Icon = ({ children, className = "", fill = "none" }) => (
  <svg
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    {children}
  </svg>
);

const PlayIcon = (p) => (
  <Icon fill="currentColor" {...p}>
    <path d="M8 5v14l11-7z" />
  </Icon>
);

const PauseIcon = (p) => (
  <Icon fill="currentColor" {...p}>
    <rect x="6.5" y="4.5" width="3.5" height="15" rx="1.5" stroke="none" />
    <rect x="14" y="4.5" width="3.5" height="15" rx="1.5" stroke="none" />
  </Icon>
);

// circular arrow with the seconds baked in, mirrored for forward
const SeekIcon = ({ forward, className = "" }) => (
  <Icon className={className}>
    <g transform={forward ? "scale(-1,1) translate(-24,0)" : undefined}>
      <path d="M3 12a9 9 0 1 0 2.6-6.4" />
      <polyline points="3 3 3 8 8 8" />
    </g>
    <text
      x="12"
      y="14.9"
      textAnchor="middle"
      fontSize="8"
      fontWeight="700"
      fill="currentColor"
      stroke="none"
    >
      15
    </text>
  </Icon>
);

const HeadphonesIcon = (p) => (
  <Icon {...p}>
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </Icon>
);

const ArrowRightIcon = (p) => (
  <Icon {...p}>
    <path d="M5 12h14" />
    <polyline points="12 5 19 12 12 19" />
  </Icon>
);

export default function Player({ onOpenMessage }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const toggle = () => {
    const audio = audioRef.current;
    if (audio.paused) audio.play().then(() => setPlaying(true)).catch(() => {});
    else {
      audio.pause();
      setPlaying(false);
    }
  };

  const nudge = (delta) => {
    const audio = audioRef.current;
    audio.currentTime = Math.min(Math.max(audio.currentTime + delta, 0), duration || 0);
  };

  const seek = (e) => {
    audioRef.current.currentTime = Number(e.target.value);
    setTime(Number(e.target.value));
  };

  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <div
      className="relative min-h-[100dvh] overflow-x-hidden bg-gradient-to-br from-pink-200 via-fuchsia-200 to-rose-300 flex flex-col px-4 py-5 sm:px-6 sm:py-8"
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* floating cuteness */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        {FLOATERS.map((f, i) => (
          <span
            key={i}
            className="absolute bottom-0 animate-float-up"
            style={{ left: f.left, fontSize: f.size, animationDelay: f.delay }}
          >
            {f.emoji}
          </span>
        ))}
      </div>

      <header className="relative w-full max-w-md sm:max-w-lg mx-auto flex items-center justify-between gap-3 animate-rise-in">
        <div className="min-w-0">
          <p className="text-white/90 text-xs sm:text-sm drop-shadow">Good to see you</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white drop-shadow-lg">
            <span className="inline-flex items-center gap-2">
              Listen
              <HeadphonesIcon className="h-6 w-6 sm:h-7 sm:w-7 animate-wiggle" />
            </span>
          </h1>
        </div>
        <button
          onClick={onOpenMessage}
          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 bg-white/90 text-pink-600 text-sm font-semibold rounded-full shadow-lg hover:bg-white hover:scale-105 active:scale-95 transition-all"
        >
          Old B&apos;day
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </header>

      {/* ===== the one card ===== */}
      <main className="relative flex-1 flex items-center justify-center py-5">
        <div
          style={{ animationDelay: "120ms" }}
          className="animate-rise-in w-full max-w-sm sm:max-w-md bg-white/40 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-[2rem] p-5 sm:p-7"
        >
          <div
            className={`relative aspect-square max-h-[42vh] mx-auto w-full rounded-3xl bg-gradient-to-br from-pink-400 via-rose-400 to-fuchsia-500 flex items-center justify-center shadow-inner overflow-hidden ${
              playing ? "playing" : ""
            }`}
          >
            {/* slow light sweep across the art */}
            <span
              aria-hidden
              className="absolute -inset-1/2 animate-orbit opacity-40"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,.55) 40deg, transparent 90deg, transparent 270deg, rgba(255,255,255,.35) 310deg, transparent 360deg)",
              }}
            />

            {/* leaves drifting down behind the big one */}
            <span aria-hidden className="absolute inset-0 overflow-hidden">
              {FALLING.map((l, i) => (
                <span
                  key={i}
                  className="absolute top-0 animate-leaf-fall drop-shadow"
                  style={{ left: l.left, fontSize: l.size, animationDelay: l.delay }}
                >
                  {l.emoji}
                </span>
              ))}
            </span>

            {/* halo behind the leaf */}
            <span
              aria-hidden
              className="absolute h-2/3 w-2/3 rounded-full bg-white/40 blur-2xl animate-halo"
            />

            <span className="relative text-7xl sm:text-8xl drop-shadow-lg animate-sway">
              {TRACK.art}
            </span>

            {/* equalizer */}
            {playing && (
              <div className="absolute bottom-4 left-4 flex items-end gap-1 h-7">
                {[0, 0.15, 0.3, 0.45, 0.6].map((d) => (
                  <span
                    key={d}
                    className="w-1 h-full origin-bottom rounded-full bg-white/90 animate-bounce-bar"
                    style={{ animationDelay: `${d}s` }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="mt-5 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">{TRACK.title}</h2>
            <p className="text-sm text-gray-600">{TRACK.artist}</p>
          </div>

          {/* progress */}
          <div className="mt-5 flex items-center gap-2">
            <span className="text-[11px] text-gray-600 tabular-nums w-9 text-right">
              {fmt(time)}
            </span>
            <div className="relative flex-1 h-5 flex items-center">
              <div className="absolute inset-x-0 h-2 rounded-full bg-white/60" />
              <div
                className="absolute h-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500"
                style={{ width: `${progress}%` }}
              />
              <input
                type="range"
                aria-label="Seek"
                min={0}
                max={duration || 0}
                value={time}
                onChange={seek}
                className="relative w-full h-5 appearance-none bg-transparent cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white
                  [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-pink-500
                  [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-pink-500"
              />
            </div>
            <span className="text-[11px] text-gray-600 tabular-nums w-9">{fmt(duration)}</span>
          </div>

          {/* controls */}
          <div className="mt-5 flex items-center justify-center gap-6">
            <button
              onClick={() => nudge(-15)}
              aria-label="Back 15 seconds"
              className="h-12 w-12 flex items-center justify-center rounded-full bg-white/70 text-pink-600 shadow-md hover:bg-white hover:scale-105 active:scale-90 transition-all"
            >
              <SeekIcon className="h-6 w-6" />
            </button>
            <button
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="h-20 w-20 flex items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-xl shadow-pink-500/40 hover:scale-105 active:scale-90 transition-transform"
            >
              {playing ? (
                <PauseIcon className="h-8 w-8" />
              ) : (
                <PlayIcon className="h-8 w-8" />
              )}
            </button>
            <button
              onClick={() => nudge(15)}
              aria-label="Forward 15 seconds"
              className="h-12 w-12 flex items-center justify-center rounded-full bg-white/70 text-pink-600 shadow-md hover:bg-white hover:scale-105 active:scale-90 transition-all"
            >
              <SeekIcon forward className="h-6 w-6" />
            </button>
          </div>
        </div>
      </main>

      <p className="relative mt-auto pt-4 text-center text-white/90 text-xs sm:text-sm drop-shadow animate-rise-in">
        <span className="inline-flex items-center gap-1.5">
          <HeadphonesIcon className="h-4 w-4" />
          Wear your earbuds
        </span>
      </p>

      <audio
        ref={audioRef}
        src={TRACK.src}
        preload="metadata"
        controlsList="nodownload"
        onTimeUpdate={(e) => setTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={() => setPlaying(false)}
      />
    </div>
  );
}
