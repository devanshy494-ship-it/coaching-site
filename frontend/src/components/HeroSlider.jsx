import { useEffect, useRef, useState } from 'react';

const SLIDE_DURATION = 5000;

export default function HeroSlider({ banners }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (paused || banners.length <= 1) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % banners.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timerRef.current);
  }, [paused, banners.length]);

  if (!banners.length) return null;

  return (
    <section
      className="relative overflow-hidden bg-navy"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[420px] md:h-[520px]">
        {banners.map((banner, i) => (
          <div
            key={banner.id}
            className={`absolute inset-0 flex items-center transition-opacity duration-700 ${
              i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={i !== index}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 75% 30%, rgba(232,163,61,0.18), transparent 55%), linear-gradient(120deg, #1B2A4A 0%, #101c33 100%)',
              }}
            />
            <div className="relative max-w-7xl mx-auto px-6 w-full">
              <div className="max-w-xl">
                <p className="font-mono-num text-amber text-sm tracking-widest uppercase mb-4">
                  JEET Engg. &amp; Medical Academy
                </p>
                <h1 className="font-display text-white text-3xl md:text-5xl font-800 leading-tight mb-4">
                  {banner.heading}
                </h1>
                <p className="text-white/80 text-lg mb-8">{banner.subheading}</p>
                <a
                  href="/admissions"
                  className="inline-block bg-amber hover:bg-amber-dark text-navy-dark font-semibold px-7 py-3.5 rounded-full transition-colors"
                >
                  {banner.ctaLabel}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Manual controls */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
        {banners.map((banner, i) => (
          <button
            key={banner.id}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'w-8 bg-amber' : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </section>
  );
}