import { content } from "../data/content";
import Menu from "./Menu";

const BrandLogo = () => (
  <a
    className="flex items-center gap-3 text-white"
    href="/"
    aria-label={content.components.header.brand.ariaLabel}
  >
    <img
      className="h-12 w-12 rounded-2xl ring-1 ring-white/500"
      src={content.site.brandImage}
      alt={content.site.name}
    />
    <p className="hidden sm:flex flex-col leading-6">
      <span className="font-display text-base font-bold">
        {content.site.name}
      </span>
      <span className="font-display text-base text-slate-500">
        {content.components.header.brand.sectionLabel}
      </span>
    </p>
  </a>
);

const SocialIcons = () => (
  <div className="flex flex-wrap gap-3">
    <a
      className="btn-secondary"
      href={content.site.linkedinUrl}
      target="_blank"
      rel="noreferrer"
    >
      {content.components.header.socialLinks.linkedin}
    </a>
  </div>
);

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-300/10 bg-slate-950/70 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <BrandLogo />
        <Menu />
        <SocialIcons />
      </div>
    </header>
  );
}
