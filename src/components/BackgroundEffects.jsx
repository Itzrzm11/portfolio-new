import { useMemo } from 'react';
import '../styles/BackgroundEffects.css';

// A fixed, full-viewport ambient layer shared by every section.
// Kept purely decorative (aria-hidden) and cheap to render — plain divs
// animated with CSS, no per-frame JS — so it never competes with the
// interactive 3D scene in the hero for performance budget.
export default function BackgroundEffects() {
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 6,
        duration: Math.random() * 4 + 3,
      })),
    []
  );

  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: Math.random() * 10 + 12,
        size: Math.random() * 3 + 2,
      })),
    []
  );

  return (
    <div className="bg-effects" aria-hidden="true">
      <div className="bg-grid" />

      <div className="bg-blob bg-blob-primary" />
      <div className="bg-blob bg-blob-secondary" />
      <div className="bg-blob bg-blob-accent" />

      <div className="bg-stars">
        {stars.map((s) => (
          <span
            key={s.id}
            className="bg-star"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="bg-particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="bg-particle"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
