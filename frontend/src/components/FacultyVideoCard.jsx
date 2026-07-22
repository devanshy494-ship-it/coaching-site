import { useEffect, useRef, useState } from 'react';

const PLAY_DELAY_MS = 5500;

export default function FacultyVideoCard({ faculty }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const timerRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const startTimer = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setPlaying(true), PLAY_DELAY_MS);
  };

  const stopAndReset = () => {
    clearTimeout(timerRef.current);
    setPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  // Desktop: hover triggers the delayed play
  const handleMouseEnter = () => startTimer();
  const handleMouseLeave = () => stopAndReset();

  // Mobile: IntersectionObserver triggers the delayed play when in viewport
  useEffect(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;
    if (!isTouchDevice || !containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startTimer();
        } else {
          stopAndReset();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (playing && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [playing]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-2xl overflow-hidden bg-navy aspect-[3/4] group"
    >
      {/* Static thumbnail, shown until video kicks in */}
      <div
        className={`absolute inset-0 flex items-center justify-center bg-mist text-navy/30 font-display transition-opacity duration-300 ${
          playing ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {faculty.photo ? (
          <img src={faculty.photo} alt={faculty.name} className="w-full h-full object-cover" />
        ) : (
          'Faculty Photo'
        )}
      </div>

      {faculty.videoUrl && (
        <video
          ref={videoRef}
          src={faculty.videoUrl}
          muted={muted}
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            playing ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {playing && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMuted((m) => !m);
          }}
          className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-2 text-xs"
          aria-label={muted ? 'Unmute video' : 'Mute video'}
        >
          {muted ? '\uD83D\uDD07' : '\uD83D\uDD0A'}
        </button>
      )}

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
        <h4 className="text-white font-display font-semibold text-sm">{faculty.name}</h4>
        <p className="text-white/70 text-xs">
          {faculty.subject} \u00b7 {faculty.experience}
        </p>
      </div>
    </div>
  );
}
