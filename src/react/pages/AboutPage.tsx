import { content } from "../../data/content";
import { site } from "../../data/portfolio";

export default function AboutPage() {
	const { about } = content.pages;

	return (
		<>
			<section className="grid gap-6 lg:grid-cols-2">
				<div className="panel p-6 sm:p-8 lg:p-10">
					<p className="eyebrow">{about.hero.eyebrow}</p>
					<h1 className="max-w-[12ch] text-5xl font-semibold leading-[0.95] text-white sm:text-6xl">
						{about.hero.title}
					</h1>
					<p className="mt-4 text-sm leading-8 text-slate-300 sm:text-base">{about.hero.description}</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<a className="btn-primary" href="/projects/">
							{about.hero.actions.viewProjects}
						</a>
						<a className="btn-secondary" href={site.githubOrgUrl} target="_blank" rel="noreferrer">
							{about.hero.actions.githubOrg}
						</a>
						<a className="btn-secondary" href={site.linkedinUrl} target="_blank" rel="noreferrer">
							{about.hero.actions.linkedin}
						</a>
					</div>
				</div>

				<div className="panel p-6 sm:p-8 lg:p-10">
					<p className="section-kicker">{about.whyItWorks.kicker}</p>
					<h2 className="section-title">{about.whyItWorks.title}</h2>
					<ul className="prose-list mt-6">
						{about.whyItWorks.points.map((point) => (
							<li key={point}>{point}</li>
						))}
					</ul>
				</div>
			</section>

			<section className="mt-16">
				<div className="panel p-6 sm:p-8 lg:p-10">
					<p className="section-kicker">{about.nextStep.kicker}</p>
					<h2 className="section-title">{about.nextStep.title}</h2>
					<p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">{about.nextStep.description}</p>
				</div>
			</section>
		</>
	);
}
