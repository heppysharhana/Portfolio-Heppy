import Image from "next/image";
import Link from "next/link";
import ProjectCover from "./components/cover";
import { ButtonLink, Pill } from "./components/pill";
import { currentJob, experience, featuredSlugs, getProject, profile, projects, speaking } from "./content";

const softSkills = [
  { label: "Communication", filled: true },
  { label: "Empathy", filled: false },
  { label: "Problem-Solving", filled: true },
  { label: "Collaboration", filled: false },
  { label: "Attention to Detail", filled: false },
  { label: "Negotiation", filled: true },
  { label: "Adaptability", filled: false },
  { label: "Open-Mindedness", filled: true },
];

const tools = [
  { name: "Figma", src: "/icons/figma.svg" },
  { name: "Procreate", src: "/icons/procreate.webp" },
  { name: "Sketch", src: "/icons/sketch.svg" },
  { name: "InVision", src: "/icons/invision.svg" },
  { name: "Maze", src: "/icons/maze.webp" },
  { name: "PowerPoint", src: "/icons/powerpoint.svg" },
  { name: "Illustrator", src: "/icons/ai.svg" },
  { name: "InDesign", src: "/icons/indesign.svg" },
  { name: "Photoshop", src: "/icons/ps.svg" },
];

const socials = [
  { name: "LinkedIn", href: profile.linkedin, icon: "/icons/linkedin.svg" },
  { name: "Instagram", href: profile.instagram, icon: "/icons/instagram.svg" },
  { name: "Dribbble", href: profile.dribbble, icon: "/icons/dribbble.webp" },
].filter((s) => s.href); // Dribbble stays hidden until it has a URL

const about = [
  "a Passionate UI/UX Designer at Citilink Indonesia with experience designing digital products across commercial, operational, and internal business functions.",
  "Since 2023, I have worked on products ranging from passenger booking experiences to operational tools used by pilots, flight attendants, and company employees.",
  "My work covers the design process from understanding business and user needs, mapping workflows, creating wireframes and prototypes, to collaborating with developers and reviewing the implemented designs.",
  "I enjoy turning complex requirements into clear, intuitive, and practical digital experiences that support both user needs and business objectives.",
];

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedProjects />
      <CurrentJob />
      <Experience />
      <Speaking />
      <IndexContent />
    </>
  );
}

function Hero() {
  // Sand layers sit at y=-275 in a 1080px-tall box inside the 764px frame → 87% vertical position.
  const sand = "object-cover object-[50%_87%]";
  return (
    <section className="relative isolate h-svh max-h-[900px] min-h-[560px] overflow-hidden bg-night">
      <Image src="/images/sand-1.webp" alt="" fill sizes="100vw" loading="eager" className={sand} />
      <Image src="/images/sand-2.webp" alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className={sand} />

      <header className="absolute inset-x-0 top-8 z-10 flex justify-between px-6 text-base md:top-[43px] md:px-11 md:text-lg">
        <p>
          Masayu <b>Heppy Sharhana</b>
        </p>
        <p className="md:text-xl">
          <b>UIUX</b> Designer
        </p>
      </header>

      <div className="absolute inset-x-0 top-[40%] px-4 text-center">
        <h1 className="font-bold leading-none">
          <span className="text-[clamp(1.5rem,3.33vw,3rem)] font-normal">2026</span>
          <span className="text-[clamp(3rem,7.5vw,6.75rem)]">PORTFOLIO</span>
        </h1>
        <p className="mt-1 text-[clamp(1.4rem,3.7vw,3.3rem)] leading-tight">
          <b>UIUX</b> Design &nbsp;|&nbsp; Product <b>Design</b>
        </p>
      </div>

      {/* Top sand layer drifts over the title, like in the design. */}
      <Image src="/images/sand-3.webp" alt="" fill sizes="100vw" loading="eager" className={`${sand} pointer-events-none`} />
    </section>
  );
}

function Introduction() {
  return (
    <section className="bg-dashed-grid">
      {/* minmax(0,1fr) keeps one wide child from stretching the single mobile column past the screen */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)] gap-12 px-6 py-16 md:px-[59px] lg:grid-cols-[167px_minmax(0,576px)_246px_224px] lg:justify-between lg:gap-x-8 lg:gap-y-10 lg:py-[76px]">
        <h2 className="bg-linear-to-b from-white to-white/30 bg-clip-text text-[clamp(2rem,10vw,3rem)] font-extrabold leading-[1.26] text-transparent lg:row-span-2 lg:text-8xl">
          <span className="lg:hidden">INTRODUCTION</span>
          <span className="hidden lg:block">
            INT
            <br />
            RO
            <br />
            DU
            <br />
            CTI
            <br />
            ON
          </span>
        </h2>

        <div className="lg:pt-9">
          <p className="text-[21px]">About me,</p>
          <p className="mt-2 text-xl font-bold">I’m Heppy Sharhana</p>
          <div className="mt-5 text-base leading-8 font-bold lg:text-justify">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold">SOFT SKILL</h3>
          <ul className="mt-6 grid w-fit grid-cols-3 gap-x-7 gap-y-6">
            {tools.map((t) => (
              <li key={t.name}>
                <Image src={t.src} alt={t.name} title={t.name} width={64} height={64} className="size-14 object-contain lg:size-16" />
              </li>
            ))}
          </ul>
        </div>

        <aside className="flex flex-col gap-4 sm:flex-row sm:items-end lg:row-span-2 lg:flex-col lg:items-start lg:gap-0">
          <p className="text-xl lg:mb-3">
            {profile.city}
            <br />
            <b>{profile.role}</b>
          </p>
          <Image
            src="/images/portrait.webp"
            alt="Portrait of Masayu Heppy Sharhana"
            width={224}
            height={300}
            sizes="224px"
            className="h-[300px] w-[224px] object-cover"
          />
          <div className="lg:mt-auto">
            <p className="text-xl font-bold">Let’s Connect</p>
            <ul className="mt-3 flex gap-[18px]">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} className="block transition-opacity hover:opacity-80">
                    <Image src={s.icon} alt="" width={40} height={40} className="size-10" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-2 lg:col-start-2 lg:gap-x-3 lg:gap-y-[14px]">
          {softSkills.map((s) => (
            <li key={s.label} className="[&>span]:w-full [&>span]:justify-center [&>span]:px-3 [&>span]:whitespace-nowrap">
              <Pill filled={s.filled}>{s.label}</Pill>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Small "[LABEL]" over each section heading, the same style as the case study slides.
function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div>
      <p className="font-helvetica text-sm tracking-[0.2em] text-white/60 md:text-base">[{label}]</p>
      <h2 className="mt-2 text-4xl font-extrabold md:text-[56px] md:leading-tight">{title}</h2>
    </div>
  );
}

function FeaturedProjects() {
  // getProject only misses if a slug in featuredSlugs is mistyped; skip it rather than crash the home page.
  const featured = featuredSlugs.map(getProject).filter((p) => p !== undefined);
  return (
    <section id="featured" className="bg-ink">
      <div className="mx-auto max-w-[1440px] px-6 pt-20 pb-10 md:px-[83px] md:pt-[120px]">
        <SectionHeading label="FEATURED" title="Top Projects" />
      </div>
      <ol className="flex flex-col gap-10 lg:gap-0">
        {featured.map((p) => {
          const first = p.slides[0];
          if (first.type !== "cover") return null;
          return (
            <li key={p.slug}>
              <ProjectCover cover={first.cover} project={p}>
                <Link
                  href={`/work/${p.slug}`}
                  className="inline-flex h-11 items-center rounded-full border border-white bg-white px-[30px] text-sm text-muted uppercase transition-opacity hover:opacity-80 md:h-[51px] md:text-base"
                >
                  View Case Study →
                </Link>
              </ProjectCover>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function CurrentJob() {
  return (
    <section id="current-job" className="bg-dashed-grid">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)] gap-10 px-6 py-20 md:px-[83px] md:py-[120px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <SectionHeading label="CURRENT JOB" title={currentJob.role} />
          <p className="mt-4 text-2xl font-bold">{currentJob.company}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Pill filled>{currentJob.period}</Pill>
            <Pill>{profile.city}</Pill>
          </div>
          <p className="mt-8 text-lg leading-[1.6]">{currentJob.summary}</p>
        </div>

        <div>
          <h3 className="text-xl font-bold">Key Responsibilities</h3>
          <ol className="mt-6 flex flex-col gap-4">
            {currentJob.responsibilities.map((r, i) => (
              <li key={r} className="flex gap-5 border-t border-line pt-4">
                <span className="text-xl font-extrabold text-white/40 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-base leading-[1.6] md:text-lg">{r}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="bg-night">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-[83px] md:py-[120px]">
        <SectionHeading label="EXPERIENCE" title="Where I’ve Worked" />
        <ul className="mt-12">
          {experience.map((job) => (
            <li
              key={job.company}
              className="grid grid-cols-[minmax(0,1fr)] gap-4 border-t border-line py-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12"
            >
              <p className="text-lg font-bold text-white/60">{job.period}</p>
              <div>
                <h3 className="text-2xl font-extrabold md:text-3xl">{job.role}</h3>
                <p className="mt-1 text-lg">{job.company}</p>
                <p className="mt-5 max-w-[760px] text-base leading-[1.6] md:text-lg">{job.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {job.tools.map((t) => (
                    <li key={t}>
                      <Pill>{t}</Pill>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Speaking() {
  return (
    <section id="speaking" className="bg-[#1b1b22]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-[83px] md:py-[120px]">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-20">
          <div>
            <SectionHeading label={speaking.role.toUpperCase()} title={speaking.title} />
            <div className="mt-6 flex flex-wrap gap-3">
              <Pill filled>Talkshow Guest Speaker</Pill>
              <Pill>{speaking.date}</Pill>
            </div>
            <p className="mt-8 max-w-[640px] text-lg leading-[1.6]">{speaking.description}</p>
            <div className="mt-8">
              <ButtonLink link={speaking.article} />
            </div>
          </div>
          <a href={speaking.article.href} target="_blank" rel="noreferrer" className="block transition-opacity hover:opacity-80">
            <Image
              src="/speaking/article.webp"
              alt="News article: AI Talent Day 2025 highlights women’s leadership in the national digital transformation"
              width={775}
              height={857}
              sizes="(min-width: 1024px) 420px, 100vw"
              className="h-auto w-full"
            />
          </a>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Image
            src="/speaking/photos-1.webp"
            alt="Photos from the AI Talent Day & Graduation 2025 talkshow"
            width={1440}
            height={1081}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto w-full"
          />
          <Image
            src="/speaking/photos-2.webp"
            alt="AI Talent Day & Graduation 2025 event poster and session photos"
            width={1440}
            height={1081}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}

function IndexContent() {
  return (
    <section id="work" className="bg-ink">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-[83px] md:pt-[26px] md:pb-[120px]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-4xl font-extrabold md:text-[56px] md:leading-[82px]">Index Content</h2>
          <span className="inline-flex h-12 items-center rounded-full border-[1.5px] border-white px-[50px] text-xl md:h-[65px] md:text-[28px]">
            {profile.role}
          </span>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-[94px] lg:grid-cols-3 lg:gap-x-[61px] lg:gap-y-[29px]">
          {projects.map((p) => {
            const [kind, years] = p.period.split(" | ");
            return (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className="group relative flex h-[199px] overflow-hidden bg-panel transition-colors hover:bg-pill"
                >
                  <div className={`relative h-full shrink-0 ${p.thumbNarrow ? "w-[94px]" : "w-1/2"}`}>
                    <Image
                      src={p.thumb}
                      alt=""
                      fill
                      sizes={p.thumbNarrow ? "94px" : "(min-width: 1024px) 190px, 50vw"}
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col px-4 py-[33px]">
                    <span className="absolute top-0 right-[10px] text-xs">{p.number}</span>
                    <h3 className="text-2xl leading-[1.15] font-extrabold group-hover:underline">{p.cardTitle}</h3>
                    <p className="mt-2 text-xs leading-[1.35]">{p.cardSubtitle}</p>
                    <p className="mt-auto text-xs">
                      {kind} | <b>{years}</b>
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
