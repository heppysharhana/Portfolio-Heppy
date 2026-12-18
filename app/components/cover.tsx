import Image from "next/image";
import type { Cover, Project } from "../content";
import LaptopCover from "./laptop-cover";
import { Pill } from "./pill";

// Project cover: device-mockup visual with the title, tags and description on top of it
// (as in Figma) on large screens, stacked under it on smaller ones.
// Used as the first slide of a case study and for the featured projects on the home page.
// Laptop mockups open up (on scroll, or on load as the page title).
export default function ProjectCover({
  cover,
  project,
  showText = true,
  isPageTitle = false,
  children,
}: {
  cover: Cover;
  project: Project;
  showText?: boolean;
  isPageTitle?: boolean; // h1 on the case study page, h3 inside the home page list
  children?: React.ReactNode; // buttons under the text
}) {
  const right = cover.textSide === "right";
  const Title = isPageTitle ? "h1" : "h3";
  return (
    <div className="relative mx-auto max-w-[1440px]">
      {cover.laptop ? (
        <LaptopCover laptop={cover.laptop} alt={`${project.title} shown on a laptop mockup`} playOnLoad={isPageTitle} />
      ) : (
        <Image
          src={cover.image}
          alt={`${project.title} shown on device mockups`}
          width={cover.width}
          height={cover.height}
          sizes="(min-width: 1440px) 1440px, 100vw"
          loading={isPageTitle ? "eager" : "lazy"}
          fetchPriority={isPageTitle ? "high" : undefined}
          className={`h-auto w-full ${isPageTitle ? "intro-settle" : ""}`}
        />
      )}
      <div
        className={`flex flex-col gap-6 px-6 py-10 lg:absolute lg:top-[11%] lg:w-[36%] lg:max-w-[544px] lg:p-0 ${
          right ? "lg:left-[64%]" : "lg:left-[5.8%]"
        } ${showText ? "" : "lg:top-auto lg:bottom-[25%]"}`}
      >
        {showText && (
          <>
            <Title
              className={`text-4xl leading-tight font-extrabold lg:text-[clamp(2.5rem,3.9vw,3.5rem)] ${isPageTitle ? "intro-fade" : ""}`}
              style={{ "--delay": "0.3s" } as React.CSSProperties}
            >
              {project.title}
            </Title>
            <div className="flex flex-wrap gap-3">
              <Pill filled>{project.category}</Pill>
              <Pill>{project.year}</Pill>
            </div>
            <div className="flex flex-col gap-4 text-lg leading-[1.5] tracking-[0.05em] lg:mt-10 lg:max-w-[min(380px,26vw)] lg:text-[clamp(1rem,1.4vw,1.25rem)]">
              {project.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </>
        )}
        {children && <div className="flex flex-col items-start gap-5">{children}</div>}
      </div>
    </div>
  );
}
