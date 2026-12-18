"use client";

import { m, useMotionValueEvent, useScroll, type Variants } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Job } from "../content";
import { Reveal, RevealLines } from "./motion";
import { Pill } from "./pill";

const ease = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/*
  Large screens: the section pins for one screen of scroll per company. The scroll position picks
  the company on stage; its logo card flips in, its year sits huge behind it, the light takes its
  brand colour and the role details rise in line by line. The rail at the bottom shows progress
  and jumps to a company when clicked.
  Small screens: a plain vertical timeline (pinning a long text panel on a phone reads badly).
  Every role stays in the DOM in both layouts, so screen readers and search engines get all of it.
*/
export default function Experience({ jobs }: { jobs: Job[] }) {
  return (
    <section id="experience" className="bg-night">
      <PinnedTimeline jobs={jobs} />
      <StackedTimeline jobs={jobs} />
    </section>
  );
}

function Heading() {
  return (
    <div>
      <Reveal variant="fade">
        <p className="font-helvetica text-sm tracking-[0.2em] text-white/60 md:text-base">[EXPERIENCE]</p>
      </Reveal>
      <RevealLines
        lines={["Where I’ve Worked"]}
        className="mt-2 text-4xl font-extrabold md:text-[56px] md:leading-tight short:md:text-[40px]"
      />
    </div>
  );
}

function PinnedTimeline({ jobs }: { jobs: Job[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Re-renders only when the company changes (React skips identical state).
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(jobs.length - 1, Math.max(0, Math.floor(v * jobs.length))));
  });

  // Scroll to the middle of a company's stretch of the pinned section.
  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const distance = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / jobs.length) * distance, behavior: "smooth" });
  };

  const job = jobs[active];

  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: `${jobs.length * 100}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        {/* Brand-coloured light, cross-faded per company. */}
        {jobs.map((j, i) => (
          <div
            key={j.company}
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-700"
            style={{
              opacity: i === active ? 1 : 0,
              background: `radial-gradient(50% 60% at 24% 52%, ${j.brand}40, transparent 70%)`,
            }}
          />
        ))}

        <div className="relative mx-auto flex w-full max-w-[1440px] items-end justify-between px-[83px] pt-[9svh] short:pt-[5svh]">
          <Heading />
          <p className="pb-2 text-lg text-white/50 tabular-nums" aria-hidden="true">
            <span className="text-4xl font-extrabold text-white">{pad(active + 1)}</span> / {pad(jobs.length)}
          </p>
        </div>

        <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-20 px-[83px]">
          {/* Logo card flips between companies, in front of the company's start year. */}
          <div className="grid place-items-center [perspective:1200px]" aria-hidden="true">
            {jobs.map((j, i) => (
              <m.p
                key={`${j.company}-year`}
                className="pointer-events-none col-start-1 row-start-1 text-[clamp(8rem,17vw,15rem)] leading-none font-extrabold text-transparent [-webkit-text-stroke:2px_rgb(255_255_255/0.2)]"
                initial={false}
                animate={i === active ? { opacity: 1, y: 0 } : { opacity: 0, y: i < active ? -80 : 80 }}
                transition={{ duration: 0.9, ease }}
              >
                {j.years}
              </m.p>
            ))}
            {jobs.map((j, i) => (
              <m.div
                key={`${j.company}-logo`}
                className="col-start-1 row-start-1 [backface-visibility:hidden]"
                initial={false}
                animate={
                  i === active
                    ? { rotateY: 0, opacity: 1, scale: 1 }
                    : { rotateY: i < active ? -100 : 100, opacity: 0, scale: 0.85 }
                }
                transition={{ duration: 0.9, ease }}
              >
                <LogoTile job={j} size="lg" />
              </m.div>
            ))}
          </div>

          {/* All roles share one grid cell; only the active one is visible and focusable. */}
          <div className="grid">
            {jobs.map((j, i) => (
              <RoleDetails key={j.company} job={j} active={i === active} after={i < active} />
            ))}
          </div>
        </div>

        <Rail jobs={jobs} active={active} progress={scrollYProgress} brand={job.brand} onSelect={goTo} />
      </div>
    </div>
  );
}

const group: Variants = {
  in: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
  out: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};
// `custom` is 1 for a role already passed (leaves upward) and -1 for one still to come (waits below).
const item: Variants = {
  in: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  out: (dir: number) => ({ opacity: 0, y: dir * -36, transition: { duration: 0.35, ease } }),
};

function RoleDetails({ job, active, after }: { job: Job; active: boolean; after: boolean }) {
  const dir = after ? 1 : -1;
  return (
    <m.div
      className="col-start-1 row-start-1"
      variants={group}
      initial={false}
      animate={active ? "in" : "out"}
      aria-hidden={!active}
      inert={!active}
      style={{ pointerEvents: active ? "auto" : "none" }}
    >
      <m.div variants={item} custom={dir} className="flex flex-wrap items-center gap-3">
        {job.current && (
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-black">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full opacity-70" style={{ background: job.brand }} />
              <span className="relative inline-flex size-2 rounded-full" style={{ background: job.brand }} />
            </span>
            Current role
          </span>
        )}
        <span className="text-lg font-bold text-white/60">{job.period}</span>
      </m.div>
      <m.h3 variants={item} custom={dir} className="mt-4 text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[1.05] font-extrabold short:mt-2 short:text-[2rem]">
        {job.role}
      </m.h3>
      <m.p variants={item} custom={dir} className="mt-2 text-xl font-bold" style={{ color: job.brand }}>
        {job.company}
      </m.p>
      <m.p variants={item} custom={dir} className="mt-5 max-w-[640px] text-[17px] leading-[1.6] text-white/85 short:mt-3 short:text-[15px] short:leading-[1.5]">
        {job.summary}
      </m.p>
      <m.ul variants={item} custom={dir} className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3 short:mt-4 short:gap-y-2">
        {job.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-[15px] leading-[1.5] text-white/75 short:text-[13px] short:leading-[1.45]">
            <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full" style={{ background: job.brand }} />
            {h}
          </li>
        ))}
      </m.ul>
      {job.tools.length > 0 && (
        <m.ul variants={item} custom={dir} className="mt-6 flex flex-wrap gap-3 short:mt-4">
          {job.tools.map((t) => (
            <li key={t}>
              <Pill>{t}</Pill>
            </li>
          ))}
        </m.ul>
      )}
    </m.div>
  );
}

function Rail({
  jobs,
  active,
  progress,
  brand,
  onSelect,
}: {
  jobs: Job[];
  active: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  brand: string;
  onSelect: (i: number) => void;
}) {
  return (
    <nav aria-label="Jump to a company" className="relative mx-auto w-full max-w-[1440px] px-[83px] pb-[7svh] short:pb-[4svh]">
      <div className="relative h-px bg-white/15">
        <m.div className="absolute inset-0 origin-left transition-colors duration-700" style={{ scaleX: progress, backgroundColor: brand }} />
      </div>
      <ol className="grid" style={{ gridTemplateColumns: `repeat(${jobs.length}, minmax(0, 1fr))` }}>
        {jobs.map((j, i) => (
          <li key={j.company}>
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-current={i === active ? "step" : undefined}
              className={`group -mt-[7px] flex flex-col items-start gap-3 text-left transition-colors duration-300 ${
                i === active ? "text-white" : "text-white/40 hover:text-white/80"
              }`}
            >
              <span
                className="size-[13px] rounded-full border-2 transition-transform duration-300 group-hover:scale-125"
                style={{ borderColor: j.brand, background: i <= active ? j.brand : "#0a0a0a", transform: i === active ? "scale(1.3)" : undefined }}
              />
              <span className="text-base font-bold">{j.company}</span>
              <span className="-mt-2 text-sm">{j.period}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function StackedTimeline({ jobs }: { jobs: Job[] }) {
  return (
    <div className="px-6 py-20 md:px-[83px] lg:hidden">
      <Heading />
      <ol className="relative mt-12 flex flex-col gap-14 border-l border-white/15 pl-6 md:pl-10">
        {jobs.map((j) => (
          <Reveal as="li" key={j.company} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[31px] size-[13px] rounded-full border-2 md:-left-[47px]"
              style={{ borderColor: j.brand, background: j.brand }}
            />
            <LogoTile job={j} size="sm" />
            <p className="mt-5 flex flex-wrap items-center gap-3 text-base font-bold text-white/60">
              {j.period}
              {j.current && <span className="rounded-full bg-white px-3 py-1 text-xs text-black">Current role</span>}
            </p>
            <h3 className="mt-2 text-2xl font-extrabold md:text-3xl">{j.role}</h3>
            <p className="mt-1 text-lg font-bold" style={{ color: j.brand }}>
              {j.company}
            </p>
            <p className="mt-4 text-base leading-[1.6] text-white/85">{j.summary}</p>
            <ul className="mt-4 flex flex-col gap-2">
              {j.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[15px] leading-[1.5] text-white/75">
                  <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full" style={{ background: j.brand }} />
                  {h}
                </li>
              ))}
            </ul>
            {j.tools.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-3">
                {j.tools.map((t) => (
                  <li key={t}>
                    <Pill>{t}</Pill>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

// White card for the logo; without a logo file, the company name on a dark card in its brand colour.
function LogoTile({ job, size }: { job: Job; size: "lg" | "sm" }) {
  const box = size === "lg" ? "h-[200px] w-[360px] rounded-[28px] px-12 short:h-[160px] short:w-[290px]" : "h-16 w-40 rounded-xl px-4";
  if (!job.logo) {
    return (
      <div
        className={`grid place-items-center border-2 bg-[#14141a] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)] ${box}`}
        style={{ borderColor: job.brand }}
      >
        <span className={`font-extrabold tracking-[0.08em] ${size === "lg" ? "text-5xl" : "text-lg"}`} style={{ color: job.brand }}>
          {job.company}
        </span>
      </div>
    );
  }
  return (
    <div className={`grid place-items-center bg-white shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)] ${box}`}>
      <Image src={job.logo} alt={`${job.company} logo`} width={320} height={100} className="h-auto max-h-[70%] w-full object-contain" />
    </div>
  );
}
