"use client";
import { useEffect, useRef, useState } from "react";

// One photo or video at a time. Photos move on after a few seconds, videos when they finish.
export default function Slides({ items, label }) {
  const [current, setCurrent] = useState(0);
  const videos = useRef([]);
  const next = () => setCurrent((n) => (n + 1) % items.length);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i !== current) return v.pause();
      if (v.currentTime) v.currentTime = 0;
      v.play().catch(() => {});
    });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // For videos the timer is only a fallback, in case playback is blocked.
    const timer = setTimeout(next, items[current].video ? 15000 : 3500);
    return () => clearTimeout(timer);
  }, [current]);

  return (
    <figure className="slides" aria-roledescription="carousel" aria-label={label}>
      <div className="track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {items.map((m, i) => (
          <div className="slide" key={m.src || m.video} aria-hidden={i !== current}>
            <img className="blur" src={m.poster || m.src} alt="" loading="lazy" />
            {m.video && <img src={m.poster} alt="" loading="lazy" />}
            {m.video
              ? <video ref={(el) => { videos.current[i] = el; }} src={m.video} poster={m.poster} muted playsInline preload="metadata" onEnded={next} aria-label={m.alt} />
              : <img src={m.src} alt={m.alt} loading="lazy" />}
            {m.credit && <span className="credit">{m.credit}</span>}
          </div>
        ))}
      </div>
      <div className="dots">
        {items.map((m, i) => (
          <button type="button" key={m.src || m.video} className={i === current ? "on" : ""} aria-label={`Show ${i + 1} of ${items.length}`} aria-current={i === current} onClick={() => setCurrent(i)} />
        ))}
      </div>
    </figure>
  );
}
