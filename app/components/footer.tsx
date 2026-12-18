import Image from "next/image";
import { profile } from "../content";

// Closing slide of the deck ("Thankyou For Watching") used as the site footer.
export default function Footer() {
  const contacts = [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: "linkedin.com/in/masayuheppysharhana/", href: profile.linkedin },
    { label: "instagram.com/heppysharhana", href: profile.instagram },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden bg-ink">
      <Image src="/images/sand-1.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div className="relative mx-auto flex min-h-[480px] max-w-[1440px] flex-col justify-center gap-14 px-6 py-24 md:min-h-[776px] md:px-[111px]">
        <h2 className="max-w-[544px] text-5xl font-extrabold leading-tight md:text-[56px]">
          Thankyou
          <br />
          For Watching
        </h2>
        <ul className="flex flex-col gap-4 font-helvetica text-lg md:flex-row md:flex-wrap md:justify-between md:text-[25px]">
          {contacts.map((c) => (
            <li key={c.href}>
              <a
                href={c.href}
                target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="break-all underline-offset-4 hover:underline"
              >
                [{c.label}]
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
