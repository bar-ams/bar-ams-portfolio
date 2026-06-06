import Menu from "./Menu";
import { content } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-slate-300/10 px-4 pb-10 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-8 text-sm text-slate-300 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold text-white">
            {content.site.name}
          </p>
          <p className="mt-2 max-w-md leading-7 text-slate-400">
            {content.site.tagline}
          </p>
        </div>

        <Menu />
      </div>
    </footer>
  );
}
