import { cacheLife } from "next/cache";
import Image from "next/image";
import { profile } from "../content";
import { Parallax, Reveal, Settle } from "./motion";

const credit = { name: "Azka Miftah Muhammad", href: "https://azka-muhammad.vercel.app/" };

// The year in the copyright line: cached into the static page, refreshed daily.
async function Year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-5">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

// Home page footer: an invitation to get in touch, the ways to do it, copyright and credit.
export default function Footer() {
  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <MailIcon /> },
    {
      label: "LinkedIn",
      value: "masayuheppysharhana",
      href: profile.linkedin,
      icon: <Image src="/icons/linkedin.svg" alt="" width={20} height={20} />,
    },
    {
      label: "Instagram",
      value: "@heppysharhana",
      href: profile.instagram,
      icon: <Image src="/icons/instagram.svg" alt="" width={20} height={20} />,
    },
  ];

  return (
    <footer id="contact" className="relative isolate overflow-hidden bg-ink">
      {/* Taller than the footer so the sand can drift without showing an edge. */}
      <Parallax distance={-80} className="absolute inset-x-0 -inset-y-24 -z-10">
        <Image src="/images/sand-1.webp" alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/10 to-ink/85" />

      <div className="mx-auto max-w-[1440px] px-6 pt-24 pb-10 md:px-[83px] md:pt-36">
        <Reveal>
          <div className="rounded-[28px] border border-white/10 bg-black/45 p-6 backdrop-blur-xl md:rounded-[40px] md:p-14">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <div className="min-w-0">
                <p className="font-helvetica text-sm tracking-[0.2em] text-white/60 md:text-base">[CONTACT]</p>
                <Settle className="mt-6">
                  <h2 className="text-[clamp(2.75rem,7vw,6rem)] leading-[1.02] font-extrabold">
                    Let’s work
                    <br />
                    together.
                  </h2>
                </Settle>
                <p className="mt-8 max-w-md text-lg leading-relaxed text-white/75">
                  I’m Heppy, a UI/UX designer at Citilink Indonesia in Jakarta. Have a product that needs designing,
                  or a team I could join? Send me a note.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex h-12 items-center rounded-full bg-white px-7 font-bold text-ink transition-opacity hover:opacity-85"
                  >
                    Email me
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center rounded-full border border-white/40 px-7 transition-colors hover:bg-white/10"
                  >
                    Connect on LinkedIn
                  </a>
                </div>
                <a
                  href={`mailto:${profile.email}`}
                  className="group mt-10 inline-flex items-center gap-3 text-[clamp(1.15rem,2.4vw,1.75rem)] font-bold break-all"
                >
                  {profile.email}
                  <span aria-hidden="true" className="opacity-40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:opacity-100">
                    ↗
                  </span>
                </a>
              </div>

              <ul className="flex min-w-0 flex-col gap-3 lg:justify-center">
                {channels.map((c, i) => (
                  <Reveal as="li" key={c.label} delay={0.15 + i * 0.08}>
                    <a
                      href={c.href}
                      target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.08]"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.06]">
                        {c.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-white/55">{c.label}</span>
                        <span className="block truncate font-bold">{c.value}</span>
                      </span>
                      <span aria-hidden="true" className="text-white/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-white">
                        ↗
                      </span>
                    </a>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © <Year /> {profile.name}. All rights reserved.
          </p>
          <p>
            Developed by{" "}
            <a
              href={credit.href}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-white underline-offset-4 hover:underline"
            >
              {credit.name} ↗
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
