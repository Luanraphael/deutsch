"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Slide = { src: string; alt: string; w: number; h: number };

const VISIBLE = 2;
const INTERVAL_MS = 3800;
const TRANSITION_MS = 1100;

/** Carrossel automático lento, 2 páginas por vez, em loop infinito. */
export default function EinblickCarousel({ slides }: { slides: Slide[] }) {
  // Clona as primeiras páginas no fim para o loop não "voltar" visualmente.
  const track = [...slides, ...slides.slice(0, VISIBLE)];
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const next = useCallback(() => {
    setAnimate(true);
    setIndex((i) => Math.min(i + 1, slides.length));
  }, [slides.length]);

  const prev = useCallback(() => {
    setAnimate(true);
    setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  }, [slides.length]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [next, paused]);

  // Ao chegar nos clones, salta sem animação para o início real.
  useEffect(() => {
    if (index !== slides.length) return;
    const t = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, TRANSITION_MS);
    return () => clearTimeout(t);
  }, [index, slides.length]);

  const active = index % slides.length;

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        touchX.current = null;
        setPaused(false);
        if (start === null) return;
        const dx = e.changedTouches[0].clientX - start;
        if (dx < -40) next();
        else if (dx > 40) prev();
      }}
    >
      <div className="overflow-hidden">
        <div
          className="flex"
          style={{
            transform: `translateX(-${(index * 100) / VISIBLE}%)`,
            transition: animate ? `transform ${TRANSITION_MS}ms ease-in-out` : "none",
          }}
        >
          {track.map((s, i) => (
            <div key={i} className="shrink-0 px-1 sm:px-2" style={{ width: `${100 / VISIBLE}%` }}>
              <Image
                src={s.src}
                alt={s.alt}
                width={s.w}
                height={s.h}
                sizes="(max-width: 1100px) 50vw, 540px"
                className="h-auto w-full rounded-xl bg-white shadow-[0_10px_28px_rgba(0,0,0,0.22)] ring-2 ring-[#1a1a1a]"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-label={`Seite ${i + 1}`}
            onClick={() => {
              setAnimate(true);
              setIndex(i);
            }}
            className={`h-3 rounded-full ring-2 ring-[#1a1a1a] transition-all ${
              i === active ? "w-8 bg-[#1a1a1a]" : "w-3 bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
