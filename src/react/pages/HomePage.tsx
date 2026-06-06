import ProjectCard from "../../components/ProjectCard";
import { highlights, processSteps, site } from "../../data/portfolio";
import type { CmsProject } from "../../lib/projects";

interface Props {
	projects: CmsProject[];
}

export default function HomePage({ projects }: Props) {
	return (
		<>
			<section className="grid gap-6 pt-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
				<div className="panel p-6 sm:p-8 lg:p-10">
					<p className="eyebrow">Portfolio / Project management</p>
					<h1 className="max-w-[11ch] text-5xl font-semibold leading-[0.92] text-white sm:text-6xl lg:text-[5.8rem]">
						Dark, glassy pages for your best work.
					</h1>
					<p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
						This portfolio gives you a polished home for your projects, keeps your GitHub org and
						LinkedIn profile visible, and leaves you with a simple structure you can update over
						time.
					</p>

					<div className="mt-8 flex flex-wrap gap-3">
						<a className="btn-primary" href="/projects/">
							Browse projects
						</a>
						<a className="btn-secondary" href={site.githubOrgUrl} target="_blank" rel="noreferrer">
							Open GitHub org
						</a>
						<a className="btn-secondary" href={site.linkedinUrl} target="_blank" rel="noreferrer">
							Open LinkedIn
						</a>
					</div>

					<div className="mt-8 flex flex-wrap gap-3" aria-label="Quick notes">
						<span className="rounded-full border border-slate-300/10 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300">
							Dark blue-gray palette
						</span>
						<span className="rounded-full border border-slate-300/10 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300">
							Glass surfaces
						</span>
						<span className="rounded-full border border-slate-300/10 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300">
							Tailwind powered
						</span>
					</div>
				</div>

				<div className="grid gap-6">
					<div className="panel p-6 sm:p-8">
						<h2 className="text-3xl font-semibold text-white">What this site is ready for</h2>
						<p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
							A portfolio homepage that reads from the live CMS collection and stays easy to update
							whenever you add more work.
						</p>

						<ul className="mt-6 space-y-4">
							{highlights.map((item) => (
								<li key={item.label} className="grid gap-1 rounded-[1.35rem] border border-slate-300/10 bg-slate-950/45 p-4">
									<strong className="text-base text-white">{item.label}</strong>
									<span className="text-sm leading-7 text-slate-300">{item.description}</span>
								</li>
							))}
						</ul>
					</div>

					<div className="panel p-6 sm:p-8">
						<h2 className="text-3xl font-semibold text-white">Repo hub</h2>
						<p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
							Your GitHub organization and LinkedIn profile are surfaced throughout the site so your
							work and profile stay close together.
						</p>
						<div className="mt-6 flex flex-wrap gap-3">
							<a className="btn-ghost" href={site.githubOrgUrl} target="_blank" rel="noreferrer">
								See repositories
							</a>
							<a className="btn-ghost" href={site.linkedinUrl} target="_blank" rel="noreferrer">
								View LinkedIn
							</a>
						</div>
					</div>
				</div>
			</section>

			<section className="mt-16">
				<div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
					<div>
						<p className="section-kicker">Selected work</p>
						<h2 className="section-title">Cards you can turn into real case studies.</h2>
					</div>
					<p className="section-copy">
						The site reads this section from the live CMS collection, so the project list stays in
						sync with the dashboard.
					</p>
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
						<p className="section-kicker">Management</p>
						<h2 className="section-title">Simple editing workflow.</h2>
					</div>
					<p className="section-copy">
						The structure is designed to stay manageable even if you add more work later.
					</p>
				</div>

				<div className="mt-8 grid gap-5 md:grid-cols-3">
					{processSteps.map((step) => (
						<article key={step.title} className="panel p-6">
							<h3 className="text-2xl font-semibold text-white">{step.title}</h3>
							<p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">{step.text}</p>
						</article>
					))}
				</div>
			</section>

			<section className="mt-16">
				<div className="panel p-6 sm:p-8 lg:p-10">
					<p className="section-kicker">Ready for your real projects</p>
					<h2 className="section-title">Everything is wired around your GitHub org.</h2>
					<p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
						When you update the `pojects` collection, the homepage updates with the same content
						without touching the page code.
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<a className="btn-primary" href="/about/">
							Learn more
						</a>
						<a className="btn-secondary" href="/projects/">
							Open projects
						</a>
					</div>
				</div>
			</section>
		</>
	);
}
