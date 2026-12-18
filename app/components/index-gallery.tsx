"use client";

import Image from "next/image";
import Link from "next/link";
import {
  m,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { RevealLines, TiltCard } from "./motion";

export type GalleryItem = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  kind: string; // e.g. "Inhouse"
  years: string;
  image: string; // the project's cover mockup (4:3)
};

/*
  Index Content as a pinned, curved gallery: scrolling down moves the row of cards sideways.
  The card in the middle stands upright; cards towards the edges turn away, shrink a little and
  dim, and the cover inside each card drifts against its movement (parallax).
  Reduced motion: no pinning, just a row you can scroll sideways.
*/
export default function IndexGallery({ items, role }: { items: GalleryItem[]; role: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = Boolean(useReducedMotion());
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);
  const viewport = useMotionValue(1440);
  const centers = useRef<number[]>([]); // each card's centre within the row

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      viewport.set(window.innerWidth);
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
      centers.current = Array.from(track.querySelectorAll<HTMLElement>("[data-card]"), (el) => el.offsetLeft + el.offsetWidth / 2);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [viewport]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  // The active card is the one nearest the middle of the screen.
  useMotionValueEvent(x, "change", (v) => {
    const middle = window.innerWidth / 2 - v;
    let nearest = 0;
    centers.current.forEach((c, i) => {
      if (Math.abs(c - middle) < Math.abs(centers.current[nearest] - middle)) nearest = i;
    });
    setActive(nearest);
  });

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-title"
      className="relative bg-ink"
      // Vertical scroll a bit shorter than the sideways distance, so the row moves briskly.
      style={reduce ? undefined : { height: `calc(100svh + ${Math.round(distance * 0.8)}px)` }}
    >
      <div className={reduce ? "py-16" : "sticky top-0 flex h-svh flex-col justify-center overflow-hidden"}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_70%_20%,rgb(255_255_255/0.06),transparent_70%)]"
        />

        <m.div
          ref={trackRef}
          style={reduce ? undefined : { x }}
          // --card: the card width; the row ends with padding that leaves the last card centred.
          className={`relative flex items-center gap-6 pl-6 [--card:82vw] sm:[--card:30rem] md:gap-10 md:pl-[83px] md:[--card:min(44rem,62vw,calc((100svh-11rem)*4/3))] ${
            reduce ? "snap-x overflow-x-auto pr-6 pb-6 md:pr-[83px]" : "w-max pr-[calc(50vw-var(--card)/2)]"
          }`}
        >
          <div className="flex w-[78vw] shrink-0 flex-col sm:w-[22rem] md:w-[26rem]">
            <h2 id="work-title">
              <RevealLines lines={["Index Content"]} className="text-4xl font-extrabold md:text-[56px] md:leading-tight" />
            </h2>
            <span className="mt-6 inline-flex h-12 w-fit items-center rounded-full border-[1.5px] border-white px-8 text-lg md:text-xl">
              {role}
            </span>
            <p className="mt-6 max-w-xs text-base leading-relaxed text-white/70">
              All {items.length} case studies. Pick one to see the whole story.
            </p>
            {!reduce && (
              <p aria-hidden="true" className="mt-8 inline-flex items-center gap-3 text-sm text-white/50">
                Scroll to browse
                <span className="h-px w-12 bg-gradient-to-r from-white/60 to-transparent" />
              </p>
            )}
          </div>

          {items.map((item) => (
            <Card key={item.slug} item={item} total={items.length} x={x} viewport={viewport} still={reduce} />
          ))}
        </m.div>

        {!reduce && (
          <div aria-hidden="true" className="absolute inset-x-6 bottom-8 md:inset-x-[83px]">
            <div className="mb-3 flex items-baseline justify-between gap-6 text-sm">
              <span className="truncate text-white/70">{items[active].title}</span>
              <span className="shrink-0 tabular-nums">
                <b className="text-base">{String(active + 1).padStart(2, "0")}</b>
                <span className="text-white/50"> / {String(items.length).padStart(2, "0")}</span>
              </span>
            </div>
            <div className="h-px bg-white/15">
              <m.div className="h-full origin-left bg-white" style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Card({
  item,
  total,
  x,
  viewport,
  still,
}: {
  item: GalleryItem;
  total: number;
  x: MotionValue<number>;
  viewport: MotionValue<number>;
  still: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const center = useMotionValue(0); // the card's centre within the row, measured once per layout

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => center.set(el.offsetLeft + el.offsetWidth / 2);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [center]);

  // Distance from the middle of the screen, in screen widths (0 = centred, ±1 = a screen away).
  const offset = useTransform([x, center, viewport], ([v, c, w]: number[]) => (c + v - w / 2) / w);
  const rotateY = useTransform(offset, [-1, 0, 1], [28, 0, -28]);
  const scale = useTransform(offset, [-1, 0, 1], [0.86, 1, 0.86]);
  const shade = useTransform(offset, [-1, 0, 1], [0.6, 0, 0.6]);
  const drift = useTransform(offset, [-1, 1], ["7%", "-7%"]);

  return (
    <m.div
      ref={ref}
      data-card
      // Perspective per card, so every card turns about its own centre the same way.
      style={still ? undefined : { rotateY, scale, transformPerspective: 1400 }}
      className="w-(--card) shrink-0 snap-center"
    >
      <TiltCard max={5}>
        <Link
          href={`/work/${item.slug}`}
          className="group relative block aspect-[4/3] overflow-hidden rounded-[24px] bg-panel outline-offset-4"
        >
          <m.div className="absolute -inset-x-[8%] inset-y-0" style={still ? undefined : { x: drift }}>
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 768px) 44rem, 82vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </m.div>
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/40" />
          {!still && <m.span aria-hidden="true" className="absolute inset-0 bg-ink" style={{ opacity: shade }} />}

          <span className="absolute top-5 left-5 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs tabular-nums backdrop-blur-md">
            {item.number} / {String(total).padStart(2, "0")}
          </span>
          <span className="absolute top-5 right-5 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs backdrop-blur-md">
            {item.kind} | <b>{item.years}</b>
          </span>

          <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 md:inset-x-7 md:bottom-7">
            <span className="min-w-0">
              <span className="block text-2xl leading-tight font-extrabold transition-transform duration-500 group-hover:translate-x-1 md:text-[32px]">
                {item.title}
              </span>
              <span className="mt-2 block text-sm leading-snug text-white/75">{item.subtitle}</span>
            </span>
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 text-lg backdrop-blur-md transition-colors duration-300 group-hover:bg-white group-hover:text-ink"
            >
              ↗
            </span>
          </span>
        </Link>
      </TiltCard>
    </m.div>
  );
}
