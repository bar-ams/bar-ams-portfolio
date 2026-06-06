import ProjectCard from "../../components/ProjectCard";
import { content } from "../../data/content";
import type { CmsProject } from "../../lib/projects";

interface Props {
  projects: CmsProject[];
}

export default function HomePage({ projects }: Props) {
  const { home } = content.pages;

  return (
    <>
      <section className="grid gap-6 pt-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
        <div className="panel p-6 sm:p-8 lg:p-10">
          <p className="eyebrow">{home.hero.eyebrow}</p>
          <h1 className="max-w-[11ch] text-5xl font-semibold leading-[0.92] text-white sm:text-6xl lg:text-[5.8rem]">
            {home.hero.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
            {home.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn-primary" href="/projects/">
              {home.hero.actions.browseProjects}
            </a>
            <a
              className="btn-secondary"
              href={content.site.githubOrgUrl}
              target="_blank"
              rel="noreferrer"
            >
              {home.hero.actions.openGithubOrg}
            </a>
            <a
              className="btn-secondary"
              href={content.site.linkedinUrl}
              target="_blank"
              rel="noreferrer"
            >
              {home.hero.actions.openLinkedin}
            </a>
          </div>

          <div
            className="mt-8 flex flex-wrap gap-3"
            aria-label={home.hero.quickNotesAriaLabel}
          >
            {home.hero.quickNotes.map((note) => (
              <span
                key={note}
                className="rounded-full border border-slate-300/10 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="panel p-6 sm:p-8">
            <h2 className="text-3xl font-semibold text-white">
              {home.readiness.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
              {home.readiness.description}
            </p>

            <ul className="mt-6 space-y-4">
              {content.pages.home.readiness.highlights.map((item) => (
                <li
                  key={item.label}
                  className="grid gap-1 rounded-[1.35rem] border border-slate-300/10 bg-slate-950/45 p-4"
                >
                  <strong className="text-base text-white">{item.label}</strong>
                  <span className="text-sm leading-7 text-slate-300">
                    {item.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel p-6 sm:p-8">
            <h2 className="text-3xl font-semibold text-white">
              {home.repoHub.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
              {home.repoHub.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                className="btn-ghost"
                href={content.site.githubOrgUrl}
                target="_blank"
                rel="noreferrer"
              >
                {home.repoHub.actions.seeRepositories}
              </a>
              <a
                className="btn-ghost"
                href={content.site.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                {home.repoHub.actions.viewLinkedin}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="section-kicker">{home.selectedWork.kicker}</p>
            <h2 className="section-title">{home.selectedWork.title}</h2>
          </div>
          <p className="section-copy">{home.selectedWork.description}</p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="section-kicker">{home.management.kicker}</p>
            <h2 className="section-title">{home.management.title}</h2>
          </div>
          <p className="section-copy">{home.management.description}</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {content.pages.home.management.steps.map((step) => (
            <article key={step.title} className="panel p-6">
              <h3 className="text-2xl font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                {step.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="panel p-6 sm:p-8 lg:p-10">
          <p className="section-kicker">{home.cta.kicker}</p>
          <h2 className="section-title">{home.cta.title}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            {home.cta.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn-primary" href="/about/">
              {home.cta.actions.learnMore}
            </a>
            <a className="btn-secondary" href="/projects/">
              {home.cta.actions.openProjects}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
