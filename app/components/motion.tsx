"use client";

import {
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";

/*
  The page's motion vocabulary, in one place.

  Performance: LazyMotion + `m` ships only the animation and in-view features (not layout/drag),
  everything animates transform, opacity or clip-path, and the in-view entrances run once.
  Reduced motion: MotionConfig drops transform animations, and the scroll-linked pieces below
  return their content without any scroll styles.
*/

const ease = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

// ---------- Entrances (play once when the element scrolls into view) ----------

const hidden = {
  up: { opacity: 0, y: 56 },
  clip: { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }, // wipes open from the top
  pop: { opacity: 0, scale: 0.5, rotate: -14 },
  fade: { opacity: 0 },
};
const shown = {
  up: { opacity: 1, y: 0 },
  clip: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" },
  pop: { opacity: 1, scale: 1, rotate: 0 },
  fade: { opacity: 1 },
};

export function Reveal({
  children,
  as = "div",
  variant = "up",
  delay = 0,
  className,
}: {
  children: ReactNode;
  as?: "div" | "li" | "p";
  variant?: keyof typeof hidden;
  delay?: number;
  className?: string;
}) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={hidden[variant]}
      whileInView={shown[variant]}
      viewport={viewport}
      transition={{ duration: variant === "pop" ? 0.7 : 1, ease, delay }}
    >
      {children}
    </Tag>
  );
}

// Heading lines that rise out of a clipped line box, one after another.
export function RevealLines({
  lines,
  as = "h2",
  className,
  lineClassNames,
  delay = 0,
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassNames?: string[]; // per line, e.g. fading colours down the INTRODUCTION stack
  delay?: number;
}) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={viewport}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.09, delayChildren: delay } } }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-clip pb-[0.08em]">
          <m.span
            className={`block ${lineClassNames?.[i] ?? ""}`}
            variants={{ hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: 1.1, ease } } }}
          >
            {line}
          </m.span>
        </span>
      ))}
    </Tag>
  );
}

// ---------- Scroll-linked (scrubbed with the scroll position) ----------

// Moves its content slower or faster than the page: positive `distance` drifts up while scrolling down.
export function Parallax({ children, distance = 60, className }: { children: ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <m.div ref={ref} style={reduce ? undefined : { y }} className={className}>
      {children}
    </m.div>
  );
}

// A visual that opens from a rounded, inset card to full size as it scrolls up the screen,
// while its content settles from a slight zoom.
export function ScrollExpand({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.2"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(8% 7% 8% 7% round 48px)", "inset(0% 0% 0% 0% round 0px)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.14, 1]);
  return (
    <m.div ref={ref} style={reduce ? undefined : { clipPath }} className={`overflow-clip ${className ?? ""}`}>
      <m.div style={reduce ? undefined : { scale }}>{children}</m.div>
    </m.div>
  );
}

// A headline that grows and tightens into place as it rises into view.
export function Settle({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.4"] });
  // Grows from its bottom-left corner, so it never runs into what comes after it.
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ["0.06em", "-0.01em"]);
  return (
    <m.div ref={ref} style={reduce ? undefined : { scale, letterSpacing }} className={`origin-bottom-left ${className ?? ""}`}>
      {children}
    </m.div>
  );
}

// A paragraph whose words brighten in reading order as it scrolls through the screen.
export function ScrubWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={!!reduce}>
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, range, still }: { children: string; progress: MotionValue<number>; range: [number, number]; still: boolean }) {
  // Dimmed words stay readable: this is a reading focus, not a hide-and-show.
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <m.span style={still ? undefined : { opacity }}>{children} </m.span>;
}

// ---------- Pointer ----------

const spring = { stiffness: 260, damping: 24, mass: 0.6 };

// Tilts toward the cursor in 3D with a soft glare; touch and reduced motion get the flat card.
export function TiltCard({ children, className, max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hover = useMotionValue(0);
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const glareOpacity = useSpring(hover, spring);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const gx = useTransform(sx, [0, 1], [0, 100]);
  const gy = useTransform(sy, [0, 1], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.16), transparent 55%)`;

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === "touch") return;
    const box = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - box.left) / box.width);
    py.set((e.clientY - box.top) / box.height);
    hover.set(1);
  };
  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
    hover.set(0);
  };

  return (
    <m.div
      className={`relative ${className ?? ""}`}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
      {!reduce && <m.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glare, opacity: glareOpacity }} />}
    </m.div>
  );
}
