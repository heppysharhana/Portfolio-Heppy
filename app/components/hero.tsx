"use client";

import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import DuneField from "./dune-field";

const TITLE = [..."PORTFOLIO"];

/*
  Pinned for one extra screen of scroll. Over that distance the 3D camera flies across the dunes
  (DuneField reads the scroll itself) while the title letters drift apart, grow and fade,
  the subtitle sinks away and the header and scroll cue disappear.
  Reduced motion: the section is a normal one-screen hero.
*/
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const titleScale = useTransform(p, [0, 1], [1, 1.5]);
  const titleOpacity = useTransform(p, [0.35, 0.85], [1, 0]);
  const subtitleY = useTransform(p, [0, 0.6], [0, 120]);
  const subtitleOpacity = useTransform(p, [0, 0.45], [1, 0]);
  const chromeOpacity = useTransform(p, [0, 0.15], [1, 0]);
  const yearOpacity = useTransform(p, [0, 0.2], [1, 0]); // gone before the spreading "P" reaches it

  // Sand layers sit at y=-275 in a 1080px-tall box inside the 764px frame → 87% vertical position.
  // The photo is the first paint; once the 3D dunes have drawn a frame they fade in over it (data-webgl=on).
  const sand = "object-cover object-[50%_87%] transition-opacity duration-1000 group-data-[webgl=on]:opacity-0";

  return (
    <section ref={ref} className="relative h-[200svh] motion-reduce:h-svh">
      <div className="group sticky top-0 isolate h-svh min-h-[560px] overflow-hidden bg-night">
        <Image src="/images/sand-1.webp" alt="" fill sizes="100vw" loading="eager" className={sand} />
        <Image src="/images/sand-2.webp" alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className={sand} />
        <DuneField />

        <m.header
          style={reduce ? undefined : { opacity: chromeOpacity }}
          className="intro-fade absolute inset-x-0 top-8 z-10 flex justify-between px-6 text-base md:top-[43px] md:px-11 md:text-lg"
        >
          <p>
            Masayu <b>Heppy Sharhana</b>
          </p>
          <p className="md:text-xl">
            <b>UIUX</b> Designer
          </p>
        </m.header>

        <div className="absolute inset-x-0 top-[40%] z-10 px-4 text-center">
          <m.h1
            aria-label="2026 Portfolio"
            style={reduce ? undefined : { scale: titleScale, opacity: titleOpacity }}
            className="font-bold leading-none"
          >
            <m.span
              aria-hidden="true"
              style={reduce ? undefined : { opacity: yearOpacity }}
              className="inline-block overflow-x-visible overflow-y-clip"
            >
              {/* <span className="intro-rise text-[clamp(1.5rem,3.33vw,3rem)] font-normal">2026</span> */}
            </m.span>
            {/* Letters rise in on load (CSS, before hydration), then spread apart on scroll. */}
            <span aria-hidden="true" className="inline-block overflow-x-visible overflow-y-clip text-[clamp(3rem,7.5vw,6.75rem)]">
              {TITLE.map((letter, i) => (
                <Letter key={i} index={i} progress={p} still={reduce}>
                  {letter}
                </Letter>
              ))}
            </span>
          </m.h1>
          <m.p
            style={reduce ? undefined : { y: subtitleY, opacity: subtitleOpacity }}
            className="intro-fade mt-1 text-[clamp(1.4rem,3.7vw,3.3rem)] leading-tight [--delay:0.7s]"
          >
            <b>UIUX</b> Design &nbsp;|&nbsp; Product <b>Design</b>
          </m.p>
        </div>

        <m.div
          aria-hidden="true"
          style={reduce ? undefined : { opacity: chromeOpacity }}
          className="intro-fade absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-xs tracking-[0.3em] text-white/60 [--delay:1.4s] motion-safe:flex"
        >
          SCROLL
          <span className="relative h-10 w-px overflow-hidden bg-white/20">
            <span className="scroll-cue absolute inset-x-0 top-0 h-4 bg-white" />
          </span>
        </m.div>

        {/* Top sand layer drifts over the title, like in the design (photo version only). */}
        <Image src="/images/sand-3.webp" alt="" fill sizes="100vw" loading="eager" className={`${sand} pointer-events-none z-20`} />
      </div>
    </section>
  );
}

// Each letter moves away from the middle of the word; the outer letters travel furthest.
function Letter({ children, index, progress, still }: { children: string; index: number; progress: MotionValue<number>; still: boolean }) {
  const fromCenter = index - (TITLE.length - 1) / 2;
  const x = useTransform(progress, [0, 1], ["0em", `${fromCenter * 0.35}em`]);
  return (
    <m.span style={still ? undefined : { x }} className="inline-block">
      <span className="intro-rise" style={{ "--i": index + 1 } as React.CSSProperties}>
        {children}
      </span>
    </m.span>
  );
}
