"use client";

import Image from "next/image";
import { animate, m, useMotionTemplate, useMotionValue, useScroll, useTransform } from "motion/react";
import { useEffect, useId, useRef } from "react";
import type { Laptop } from "../content";

/*
  A laptop mockup that opens as it scrolls into view (or right after load on a case study's first
  cover): the lid swings up about its hinge, the room light comes up with it, then the screen
  lights up with the design.

  The photo is split into layers (see `Laptop` in content.ts). To turn the lid about its hinge, the
  transform turns the hinge level, tilts the lid in 3D around it, then turns it back.
  Seen from above (with a `deck`), the closed lid lies on the keyboard showing its back: that back
  folds up first, then the front swings open.
  Reduced motion: the laptop is simply shown open (the motion-reduce classes override the styles).
*/

// The cover image is 2880×2160; layers are placed in percentages of it.
const W = 2880;
const H = 2160;

type Layer = NonNullable<Laptop["base"]>;

function LayerImage({ layer, eager }: { layer: Layer; eager: boolean }) {
  const share = layer.width / W;
  return (
    <Image
      src={layer.src}
      alt=""
      width={layer.width}
      height={layer.height}
      sizes={`(min-width: 1440px) ${Math.round(share * 1440)}px, ${Math.ceil(share * 100)}vw`}
      loading={eager ? "eager" : "lazy"}
      className="absolute h-auto max-w-none"
      style={{ left: `${(layer.x / W) * 100}%`, top: `${(layer.y / H) * 100}%`, width: `${share * 100}%` }}
    />
  );
}

const points = (corners: [number, number][]) => corners.map(([x, y]) => `${x},${y}`).join(" ");

export default function LaptopCover({ laptop, alt, playOnLoad = false }: { laptop: Laptop; alt: string; playOnLoad?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const gradientId = `lid-${useId().replace(/[^\w-]/g, "")}`; // usable inside url(#…)

  // From half in view to centred: the covers are taller than a laptop screen, so starting earlier
  // would play the closed state while the laptop itself is still below the fold.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["center 1", "center 0.4"] });
  const loadProgress = useMotionValue(0);
  useEffect(() => {
    if (!playOnLoad) return;
    const controls = animate(loadProgress, 1, { delay: 0.5, duration: 2.4, ease: [0.65, 0, 0.35, 1] });
    return () => controls.stop();
  }, [playOnLoad, loadProgress]);
  const progress = playOnLoad ? loadProgress : scrollYProgress;

  // 0 → 1: (lid back folds up) → lid swings open → screen turns on.
  const backTilt = useTransform(progress, [0.2, 0.5], [0, 90]);
  const lidTilt = useTransform(progress, laptop.deck ? [0.5, 0.85] : [0.2, 0.8], [-90, 0]);
  const opened = useTransform(lidTilt, [-90, 0], [0, 1]);
  const roomDim = useTransform(opened, [0, 1], [0.45, 0]);
  const screenOff = useTransform(progress, [0.8, 1], [1, 0]);

  const [[x1, y1], [x2, y2]] = laptop.hinge;
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const origin = `${((x1 + x2) / 2 / W) * 100}% ${((y1 + y2) / 2 / H) * 100}%`;
  // Perspective in container units, so the 3D looks the same at every width.
  const lidTransform = useMotionTemplate`rotate(${angle}deg) perspective(160cqw) rotateX(${lidTilt}deg) rotate(${-angle}deg)`;
  const backTransform = useMotionTemplate`rotate(${angle}deg) perspective(160cqw) rotateX(${backTilt}deg) rotate(${-angle}deg)`;

  return (
    <div ref={ref} className="@container relative overflow-hidden">
      <Image
        src={laptop.background}
        alt={alt}
        width={W}
        height={H}
        sizes="(min-width: 1440px) 1440px, 100vw"
        loading={playOnLoad ? "eager" : "lazy"}
        fetchPriority={playOnLoad ? "high" : undefined}
        className="h-auto w-full"
      />
      {laptop.shadow && (
        <m.div className="absolute inset-0 motion-reduce:opacity-100!" style={{ opacity: opened }}>
          <LayerImage layer={laptop.shadow} eager={playOnLoad} />
        </m.div>
      )}
      {laptop.deck && (
        <m.svg
          aria-hidden="true"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full motion-reduce:hidden"
          style={{ transform: backTransform, transformOrigin: origin }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#4a4c53" />
              <stop offset="0.55" stopColor="#2e3034" />
              <stop offset="1" stopColor="#3c3e44" />
            </linearGradient>
          </defs>
          <polygon
            points={points(laptop.deck)}
            fill={`url(#${gradientId})`}
            stroke="#5d6068"
            strokeWidth={12}
            strokeLinejoin="round"
          />
        </m.svg>
      )}
      <m.div
        className="absolute inset-0 will-change-transform motion-reduce:transform-none!"
        style={{ transform: lidTransform, transformOrigin: origin }}
      >
        <LayerImage layer={laptop.lid} eager={playOnLoad} />
        <m.svg
          aria-hidden="true"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full motion-reduce:hidden"
          style={{ opacity: screenOff }}
        >
          <polygon points={points(laptop.screen)} fill="#000" stroke="#000" strokeWidth={6} strokeLinejoin="round" />
        </m.svg>
      </m.div>
      {laptop.base && <LayerImage layer={laptop.base} eager={playOnLoad} />}
      <m.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black motion-reduce:hidden" style={{ opacity: roomDim }} />
    </div>
  );
}
