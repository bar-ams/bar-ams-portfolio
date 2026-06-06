import ProjectCard from "../../components/ProjectCard";
import { site } from "../../data/portfolio";
import type { CmsProject } from "../../lib/projects";

interface Props {
	projects: CmsProject[];
}

export default function ProjectsPage({ projects }: Props) {
	return (
		<>
			<section className="panel p-6 sm:p-8 lg:p-10">
				<p className="eyebrow">Projects</p>
				<h1 className="max-w-[12ch] text-5xl font-semibold leading-[0.95] text-white sm:text-6xl">
					Your work, organized from the CMS collection.
				</h1>
				<p className="mt-4 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
					This page reads directly from the `pojects` collection, so the dashboard controls the
					project list and item pages.
				</p>
				<div className="mt-8 flex flex-wrap gap-3">
					<a className="btn-primary" href={site.githubOrgUrl} target="_blank" rel="noreferrer">
						Browse GitHub org
					</a>
					<a className="btn-secondary" href={site.linkedinUrl} target="_blank" rel="noreferrer">
						LinkedIn
					</a>
					<a className="btn-secondary" href="/">
						Back home
					</a>
				</div>
			</section>

			<section className="mt-16">
				<div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
					{projects.map((project) => (
						<ProjectCard key={project._id} project={project} />
					))}
				</div>
			</section>

			<section className="mt-16">
				<div className="panel p-6 sm:p-8 lg:p-10">
					<p className="section-kicker">Content model</p>
					<h2 className="section-title">What each CMS entry holds</h2>
					<ul className="prose-list mt-6">
						<li>Name</li>
						<li>Description</li>
						<li>Image</li>
						<li>GitHub link</li>
					</ul>
				</div>
			</section>
		</>
	);
}
