"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "./icons";

const slides = [
  {
    slug: "rs-components",
    image: "cobalt",
    brand: "RS Components UK Ltd",
    lines: ["Industrial Electronics", "& Components"],
    copy: "Over 550,000 electronics and maintenance products from the world’s leading suppliers.",
  },
  {
    slug: "cross-match-technologies",
    image: "biometric",
    brand: "Cross Match Technologies",
    lines: ["Biometric Identity", "Solutions"],
    copy: "Cross Match supplies high-quality biometric identity management systems for a wide range of industries.",
  },
  {
    slug: "pradotec",
    image: "terminal",
    brand: "PRADOTEC",
    lines: ["Security &", "Identification"],
    copy: "PRADOTEC designs and develops multi-application devices for security, identification, payment and authentication.",
  },
  {
    slug: "microbit",
    image: "microbit",
    brand: "Micro:bit",
    lines: ["BBC micro:bit", "for Education"],
    copy: "Get creative with the new micro:bit, now with a built-in speaker and microphone.",
  },
  {
    slug: "icon-life-saver",
    image: "water",
    brand: "Icon LifeSaver",
    lines: ["Safe Water,", "Anywhere"],
    copy: "LifeSaver Jerrycan. Fill, pump and drink with a portable water purifier that needs no electrical power.",
  },
  {
    slug: "rs-components",
    image: "gears",
    brand: "RS Components UK Ltd",
    lines: ["Over 500k High", "Quality Products"],
    copy: "RS Components operates in 32 countries, serving over one million customers and shipping more than 46,000 parcels on the day of order.",
  },
];

export function Showcase() {
  const [current, setCurrent] = useState(0);
  const [prepared, setPrepared] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [focused, setFocused] = useState(false);
  const paused = reducedMotion || focused;
  const startX = useRef<number | null>(null);
  const slide = slides[current];

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      setReducedMotion(motion.matches);
    }
    const frame = requestAnimationFrame(update);
    motion.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const next = (current + 1) % slides.length;
    const warmup = setTimeout(() => setPrepared(next), 5500);
    const timer = setTimeout(() => setCurrent(next), 8500);
    return () => {
      clearTimeout(warmup);
      clearTimeout(timer);
    };
  }, [current, paused]);

  function move(step: number) {
    setPrepared(current);
    setCurrent((current + slides.length + step) % slides.length);
  }

  return (
    <section
      className="showcase"
      aria-roledescription="carousel"
      aria-label="Featured partners"
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(e) => {
        startX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (startX.current === null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 65) move(dx < 0 ? 1 : -1);
        startX.current = null;
      }}
    >
      {slides.map(
        (item, i) =>
          (i === current || i === prepared) && (
            <picture key={item.image}>
              <source media="(max-width: 600px)" srcSet={`/images/${item.image}-mobile.webp`} />
              <Image
                className={i === current ? "slide-img active" : "slide-img"}
                src={`/images/${item.image}.webp`}
                alt=""
                fill
                unoptimized
                loading="eager"
                fetchPriority={i === current ? "high" : "low"}
              />
            </picture>
          ),
      )}
      <div className="slide-content" aria-live={paused ? "polite" : "off"} aria-atomic="true">
        <div key={slide.image} className="slide-copy">
          <div className="eyebrow">
            {slide.slug === "rs-components" ? (
              <Image alt="" src="/images/rs.png" unoptimized width={38} height={31} />
            ) : (
              <span className="accent-line" />
            )}
            {slide.brand}
          </div>
          <h1>
            {slide.lines[0]}
            <br />
            {slide.lines[1]}
          </h1>
          <p>{slide.copy}</p>
        </div>
        <Link href={`/${slide.slug}/`} className="pill light">
          Explore partner <Icon name="diagonal" size={19} />
        </Link>
      </div>
      <div className="arrows">
        <button className="round prev" aria-label="Previous slide" onClick={() => move(-1)}>
          <Icon name="arrow" size={22} />
        </button>
        <button className="round" aria-label="Next slide" onClick={() => move(1)}>
          <Icon name="arrow" size={22} />
        </button>
      </div>
    </section>
  );
}
