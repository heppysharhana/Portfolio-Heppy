import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectCover from "../../components/cover";
import { Reveal, RevealLines, ScrollExpand } from "../../components/motion";
import { ButtonLink } from "../../components/pill";
import { getProject, projects, type Project, type Slide } from "../../content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.title, description: project.description[0] };
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <main>
      <article>
        <nav className="absolute inset-x-0 top-0 z-20 flex justify-between px-6 pt-6 text-sm md:px-11 md:text-base">
          <Link href="/#work" className="hover:underline">
            ← Index Content
          </Link>
          <span>
            {project.number} / {String(projects.length).padStart(2, "0")}
          </span>
        </nav>

        {project.slides.map((slide, i) => (
          <SlideView key={i} slide={slide} project={project} isFirst={i === 0} />
        ))}

        {/* The end of a case study: no footer, just where to go next. Fades in without sliding: at the
            very bottom of the page a slide-up would start below the in-view line and never reveal. */}
        <nav
          aria-label="More case studies"
          className="mx-auto flex max-w-[1440px] flex-col-reverse gap-10 border-t border-white/10 px-6 pt-14 pb-20 md:flex-row md:items-end md:justify-between md:px-[83px] md:pb-36"
        >
          <Reveal variant="fade">
            <Link
              href="/"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-7 transition-colors hover:bg-white/10"
            >
              <span aria-hidden="true">←</span> Back to home
            </Link>
          </Reveal>
          <Reveal variant="fade" delay={0.1}>
            <Link href={`/work/${next.slug}`} className="group block md:text-right">
              <span className="text-sm text-white/60">Next project</span>
              <span className="mt-1 block text-3xl font-extrabold md:text-[56px] md:leading-tight">
                {next.title}{" "}
                <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </span>
            </Link>
          </Reveal>
        </nav>
      </article>
    </main>
  );
}

function SlideView({ slide, project, isFirst }: { slide: Slide; project: Project; isFirst: boolean }) {
  if (slide.type === "cover") {
    // Only the first cover repeats the title/description; later covers just add their buttons.
    return (
      <section>
        {isFirst ? (
          <ProjectCover cover={slide.cover} project={project} isPageTitle>
            {slide.cover.links?.map((l) => <ButtonLink key={l.label} link={l} />)}
          </ProjectCover>
        ) : (
          <ScrollExpand className="mx-auto max-w-[1440px]">
            <ProjectCover cover={slide.cover} project={project} showText={false}>
              {slide.cover.links?.map((l) => <ButtonLink key={l.label} link={l} />)}
            </ProjectCover>
          </ScrollExpand>
        )}
      </section>
    );
  }
  if (slide.type === "overview") return <OverviewSlide blocks={slide.blocks} />;
  if (slide.type === "typography") return <TypographySlide font={slide.font} colors={slide.colors} />;
  return (
    <section className="bg-ink">
      <ScrollExpand className="mx-auto max-w-[1440px]">
        <Image src={slide.src} alt={slide.alt} width={slide.width} height={slide.height} sizes="(min-width: 1440px) 1440px, 100vw" className="h-auto w-full" />
      </ScrollExpand>
    </section>
  );
}

function NumberBadge({ n }: { n: string }) {
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white font-futura text-2xl text-black md:size-[57px] md:text-[32px]">
      {n}
    </span>
  );
}

function OverviewSlide({ blocks }: { blocks: { title: string; body: string[] }[] }) {
  return (
    <section className="bg-dashed-grid">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-16 px-6 py-16 font-futura md:px-[94px] md:py-[79px]">
        {blocks.map((b, i) => {
          // Blocks alternate sides like the Figma slide: text left / heading right, then the reverse.
          const flip = i % 2 === 1;
          return (
            <Reveal key={b.title} className={`flex flex-col gap-6 lg:items-start lg:gap-10 ${flip ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
              <div className={`flex items-center gap-4 lg:flex-1 ${flip ? "" : "lg:flex-row-reverse"}`}>
                <NumberBadge n="01" />
                <h2 className="text-3xl font-bold md:text-[32px]">{b.title}</h2>
                <span className="hidden h-px flex-1 bg-white lg:block" />
              </div>
              <div className="text-lg leading-[1.3] font-medium md:text-xl lg:w-[560px] lg:text-justify">
                {b.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

const typeScale = [
  { name: "Title", spec: "31px | Bold" },
  { name: "Heading", spec: "17px | Bold" },
  { name: "Body", spec: "16px | Roman" },
  { name: "Button", spec: "15px | Bold" },
];

function TypographySlide({ font, colors }: { font: "helvetica" | "poppins"; colors: string[] }) {
  const fontName = font === "helvetica" ? "Helvetica LT Std." : "Poppins.";
  const fontClass = font === "helvetica" ? "font-helvetica" : "font-poppins";
  return (
    <section className="relative isolate overflow-hidden">
      <Image src="/images/typography-bg.webp" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/40" />
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-[100px] md:py-[113px]">
        <p className="font-helvetica text-xl md:text-[25px]">[TYPOGRAPHY]</p>
        <div className="mt-10 flex flex-col gap-10 lg:mt-[50px] lg:flex-row lg:items-center lg:justify-between">
          <RevealLines as="p" lines={[fontName]} className={`${fontClass} text-5xl font-bold tracking-[-0.01em] md:text-[64px]`} />
          <dl className="grid grid-cols-2 gap-x-16 gap-y-10 lg:mr-[55px] lg:gap-x-[165px] lg:gap-y-[75px]">
            {typeScale.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <dt className="font-inter text-2xl font-bold md:text-[31px]">{t.name}</dt>
                <dd className="mt-1 text-base md:text-lg">{t.spec}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-[90px] lg:grid-cols-4 lg:gap-[55px]">
          {colors.map((c, i) => (
            <Reveal
              as="li"
              key={c}
              variant="pop"
              delay={i * 0.1}
              className="flex h-[111px] items-center justify-between rounded-xl border border-white py-[10px] pr-[10px] pl-5"
            >
              <span className={`${fontClass} text-xl font-bold md:text-[23px]`}>{c}</span>
              <span className="h-full w-[113px] rounded-xl" style={{ backgroundColor: c }} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
