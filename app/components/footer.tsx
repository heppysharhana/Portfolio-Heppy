import Image from "next/image";
import { profile } from "../content";
import { Parallax, Reveal, RevealLines } from "./motion";

// Closing slide of the deck ("Thankyou For Watching") used as the site footer.
export default function Footer() {
  const contacts = [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: "linkedin.com/in/masayuheppysharhana/", href: profile.linkedin },
    { label: "instagram.com/heppysharhana", href: profile.instagram },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden bg-ink">
      {/* Taller than the footer so the sand can drift without showing an edge. */}
      <Parallax distance={-80} className="absolute inset-x-0 -inset-y-24">
        <Image src="/images/sand-1.webp" alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="relative mx-auto flex min-h-[480px] max-w-[1440px] flex-col justify-center gap-14 px-6 py-24 md:min-h-[776px] md:px-[111px]">
        <RevealLines lines={["Thankyou", "For Watching"]} className="max-w-[544px] text-5xl leading-tight font-extrabold md:text-[56px]" />
        <ul className="flex flex-col gap-4 font-helvetica text-lg md:flex-row md:flex-wrap md:justify-between md:text-[25px]">
          {contacts.map((c, i) => (
            <Reveal as="li" key={c.href} delay={0.2 + i * 0.1}>
              <a
                href={c.href}
                target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="break-all underline-offset-4 hover:underline"
              >
                [{c.label}]
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </footer>
  );
}
