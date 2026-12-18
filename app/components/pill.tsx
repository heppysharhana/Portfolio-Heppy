import type { Link } from "../content";

// Rounded tag from the design: filled dark (bold) or white outline (regular).
export function Pill({ children, filled = false }: { children: React.ReactNode; filled?: boolean }) {
  return (
    <span
      className={`inline-flex h-10 items-center rounded-full px-5 text-sm md:h-[51px] md:px-[30px] md:text-base ${
        filled ? "bg-pill font-extrabold" : "border border-white"
      }`}
    >
      {children}
    </span>
  );
}

// White call-to-action pill. The design has no URLs yet, so a link without href is shown
// dimmed and not clickable instead of pointing nowhere.
export function ButtonLink({ link }: { link: Link }) {
  const className =
    "inline-flex h-11 items-center rounded-full border border-white bg-white px-[30px] text-sm uppercase text-muted md:h-[51px] md:text-base";
  if (!link.href) {
    return (
      <span className={`${className} cursor-not-allowed opacity-50`} aria-disabled="true" title="Link coming soon">
        {link.label}
      </span>
    );
  }
  return (
    <a href={link.href} target="_blank" rel="noreferrer" className={`${className} transition-opacity hover:opacity-80`}>
      {link.label}
    </a>
  );
}
