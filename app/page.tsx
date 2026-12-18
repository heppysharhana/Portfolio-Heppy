import Image from "next/image";
import Link from "next/link";
import ProjectCover from "./components/cover";
import Experience from "./components/experience";
import Hero from "./components/hero";
import { Parallax, Reveal, RevealLines, ScrollExpand, ScrubWords, TiltCard } from "./components/motion";
import { ButtonLink, Pill } from "./components/pill";
import { experience, featuredSlugs, getProject, profile, projects, speaking } from "./content";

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
      <Experience jobs={experience} />
      <Speaking />
      <IndexContent />
    </>
  );
}

function Introduction() {
  // The vertical INT/RO/DU/CTI/ON stack fades down the lines like the gradient in the design.
  const stack = ["INT", "RO", "DU", "CTI", "ON"];
  const fades = ["text-white", "text-white/85", "text-white/70", "text-white/55", "text-white/40"];
  return (
    <section className="bg-dashed-grid">
      {/* minmax(0,1fr) keeps one wide child from stretching the single mobile column past the screen */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)] gap-12 px-6 py-16 md:px-[59px] lg:grid-cols-[167px_minmax(0,576px)_246px_224px] lg:justify-between lg:gap-x-8 lg:gap-y-10 lg:py-[76px]">
        <div className="text-[clamp(2rem,10vw,3rem)] leading-[1.26] font-extrabold lg:row-span-2 lg:text-8xl">
          <RevealLines lines={["INTRODUCTION"]} lineClassNames={["text-white/80"]} className="lg:hidden" />
          <RevealLines lines={stack} lineClassNames={fades} className="hidden lg:block" />
        </div>

        <div className="lg:pt-9">
          <Reveal>
            <p className="text-[21px]">About me,</p>
            <p className="mt-2 text-xl font-bold">I’m Heppy Sharhana</p>
          </Reveal>
          <div className="mt-5 text-base leading-8 font-bold lg:text-justify">
            {about.map((p) => (
              <ScrubWords key={p} text={p} />
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <h3 className="text-xl font-bold">SOFT SKILL</h3>
          </Reveal>
          <ul className="mt-6 grid w-fit grid-cols-3 gap-x-7 gap-y-6">
            {tools.map((t, i) => (
              <Reveal as="li" key={t.name} variant="pop" delay={i * 0.06}>
                <Image
                  src={t.src}
                  alt={t.name}
                  title={t.name}
                  width={64}
                  height={64}
                  className="size-14 object-contain transition-transform duration-300 hover:-translate-y-1 hover:rotate-6 lg:size-16"
                />
              </Reveal>
            ))}
          </ul>
        </div>

        <aside className="flex flex-col gap-4 sm:flex-row sm:items-end lg:row-span-2 lg:flex-col lg:items-start lg:gap-0">
          <Reveal>
            <p className="text-xl lg:mb-3">
              {profile.city}
              <br />
              <b>{profile.role}</b>
            </p>
          </Reveal>
          {/* The portrait wipes open, and the photo inside drifts slower than the page. */}
          <Reveal variant="clip" className="h-[300px] w-[224px] overflow-clip">
            <Parallax distance={24} className="-mt-8">
              <Image
                src="/images/portrait.webp"
                alt="Portrait of Masayu Heppy Sharhana"
                width={224}
                height={364}
                sizes="224px"
                className="h-[364px] w-[224px] object-cover"
              />
            </Parallax>
          </Reveal>
          <Reveal className="lg:mt-auto" delay={0.15}>
            <p className="text-xl font-bold">Let’s Connect</p>
            <ul className="mt-3 flex gap-[18px]">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="block transition-transform duration-300 hover:-translate-y-1 hover:scale-110"
                  >
                    <Image src={s.icon} alt="" width={40} height={40} className="size-10" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-2 lg:col-start-2 lg:gap-x-3 lg:gap-y-[14px]">
          {softSkills.map((s, i) => (
            <Reveal
              as="li"
              key={s.label}
              delay={i * 0.05}
              className="[&>span]:w-full [&>span]:justify-center [&>span]:px-3 [&>span]:whitespace-nowrap"
            >
              <Pill filled={s.filled}>{s.label}</Pill>
            </Reveal>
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
      <Reveal variant="fade">
        <p className="font-helvetica text-sm tracking-[0.2em] text-white/60 md:text-base">[{label}]</p>
      </Reveal>
      <RevealLines lines={[title]} className="mt-2 text-4xl font-extrabold md:text-[56px] md:leading-tight" />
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
              {/* Each cover opens from a rounded card to full width as it scrolls up. */}
              <ScrollExpand className="mx-auto max-w-[1440px]">
                <ProjectCover cover={first.cover} project={p}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="inline-flex h-11 items-center rounded-full border border-white bg-white px-[30px] text-sm text-muted uppercase transition-opacity hover:opacity-80 md:h-[51px] md:text-base"
                  >
                    View Case Study →
                  </Link>
                </ProjectCover>
              </ScrollExpand>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Speaking() {
  return (
    <section id="speaking" className="overflow-x-clip bg-[#1b1b22]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-[83px] md:py-[120px]">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-20">
          <div>
            <SectionHeading label={speaking.role.toUpperCase()} title={speaking.title} />
            <Reveal delay={0.1}>
              <div className="mt-6 flex flex-wrap gap-3">
                <Pill filled>Talkshow Guest Speaker</Pill>
                <Pill>{speaking.date}</Pill>
              </div>
              <p className="mt-8 max-w-[640px] text-lg leading-[1.6]">{speaking.description}</p>
              <div className="mt-8">
                <ButtonLink link={speaking.article} />
              </div>
            </Reveal>
          </div>
          <Reveal variant="clip" delay={0.1}>
            <TiltCard>
              <a href={speaking.article.href} target="_blank" rel="noreferrer" className="block">
                <Image
                  src="/speaking/article.webp"
                  alt="News article: AI Talent Day 2025 highlights women’s leadership in the national digital transformation"
                  width={775}
                  height={857}
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="h-auto w-full"
                />
              </a>
            </TiltCard>
          </Reveal>
        </div>

        {/* The two photo collages drift at different speeds. */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Parallax distance={40}>
            <Reveal variant="clip">
              <Image
                src="/speaking/photos-1.webp"
                alt="Photos from the AI Talent Day & Graduation 2025 talkshow"
                width={1440}
                height={1081}
                sizes="(min-width: 1024px) 640px, 100vw"
                className="h-auto w-full"
              />
            </Reveal>
          </Parallax>
          <Parallax distance={-40}>
            <Reveal variant="clip" delay={0.15}>
              <Image
                src="/speaking/photos-2.webp"
                alt="AI Talent Day & Graduation 2025 event poster and session photos"
                width={1440}
                height={1081}
                sizes="(min-width: 1024px) 640px, 100vw"
                className="h-auto w-full"
              />
            </Reveal>
          </Parallax>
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
          <RevealLines lines={["Index Content"]} className="text-4xl font-extrabold md:text-[56px] md:leading-[82px]" />
          <Reveal variant="fade">
            <span className="inline-flex h-12 items-center rounded-full border-[1.5px] border-white px-[50px] text-xl md:h-[65px] md:text-[28px]">
              {profile.role}
            </span>
          </Reveal>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-[94px] lg:grid-cols-3 lg:gap-x-[61px] lg:gap-y-[29px]">
          {projects.map((p, i) => {
            const [kind, years] = p.period.split(" | ");
            return (
              // Cards cascade in along each row of three, then tilt toward the cursor.
              <Reveal as="li" key={p.slug} delay={(i % 3) * 0.1}>
                <TiltCard max={6}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="group relative flex h-[199px] overflow-hidden bg-panel transition-colors hover:bg-pill"
                  >
                    <div className={`relative h-full shrink-0 overflow-hidden ${p.thumbNarrow ? "w-[94px]" : "w-1/2"}`}>
                      <Image
                        src={p.thumb}
                        alt=""
                        fill
                        sizes={p.thumbNarrow ? "94px" : "(min-width: 1024px) 190px, 50vw"}
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col px-4 py-[33px]">
                      <span className="absolute top-0 right-[10px] text-xs">{p.number}</span>
                      <h3 className="text-2xl leading-[1.15] font-extrabold transition-transform duration-500 group-hover:translate-x-1">
                        {p.cardTitle}
                      </h3>
                      <p className="mt-2 text-xs leading-[1.35]">{p.cardSubtitle}</p>
                      <p className="mt-auto text-xs">
                        {kind} | <b>{years}</b>
                      </p>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
