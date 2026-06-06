import { content } from "../data/content";

const Menu = () => (
  <nav
    className="flex flex-wrap items-center justify-center gap-4 rounded-full border border-slate-300/15 bg-slate-900/60 px-5 py-3 shadow-[0_0_0_1px_rgba(111,167,255,0.12),0_10px_40px_rgba(47,111,227,0.15)]"
    aria-label={content.components.menu.ariaLabel}
  >
    {content.components.menu.links.map((link) => (
      <a
        key={link.label}
        className="text-sm text-slate-300 hover:text-white"
        href={link.href}
        target={link.href.startsWith("http") ? "_blank" : undefined}
        rel={link.href.startsWith("http") ? "noreferrer" : undefined}
      >
        {link.label}
      </a>
    ))}
  </nav>
);

export default Menu;
