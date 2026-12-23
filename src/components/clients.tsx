"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clients from "@/content/clients.json";

export function Clients({ values }: { values: string[][] }) {
  const [reducedMotion, setReducedMotion] = useState(true);
  const [pointerOver, setPointerOver] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = reducedMotion || pointerOver || focused;
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState(0);
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(rail.current!);
    const update = () => setReducedMotion(motion.matches);
    const frame = requestAnimationFrame(update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el || paused || !visible) return;

    // The repeated row lines up exactly with the original at the wrap point.
    // Keep fractional pixels here since the browser rounds scrollLeft.
    let offset = el.scrollLeft;
    let previous = performance.now();
    let frame: number;
    function scroll(now: number) {
      if (!el) return;
      const seconds = Math.min(now - previous, 64) / 1000;
      previous = now;
      offset = (offset + seconds * 42) % (el.scrollWidth / 2);
      el.scrollLeft = offset;
      frame = requestAnimationFrame(scroll);
    }
    frame = requestAnimationFrame(scroll);
    const timer = setInterval(() => setValue((v) => (v + 1) % values.length), 5000);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };
  }, [paused, visible, values.length]);

  return (
    <>
      <div
        ref={rail}
        className="client-list"
        onPointerEnter={() => setPointerOver(true)}
        onPointerLeave={() => setPointerOver(false)}
        onPointerCancel={() => setPointerOver(false)}
        onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        {[0, 1].map((copy) =>
          clients.map((c) => (
            <a
              key={copy + c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-hidden={copy === 1 || undefined}
              tabIndex={copy === 1 ? -1 : undefined}
            >
              <Image unoptimized src={c.src} alt={c.name} width={160} height={62} />
            </a>
          )),
        )}
      </div>
      <div className="promise">
        <strong>{values[value][0]}</strong>
        <span>{values[value][1]}</span>
      </div>
    </>
  );
}
