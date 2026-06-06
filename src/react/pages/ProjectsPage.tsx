import ProjectCard from "../../components/ProjectCard";
import { content } from "../../data/content";
import { site } from "../../data/portfolio";
import type { CmsProject } from "../../lib/projects";

interface Props {
	projects: CmsProject[];
}

export default function ProjectsPage({ projects }: Props) {
	const { projects: projectsContent } = content.pages;

	return (
		<>
			<section className="panel p-6 sm:p-8 lg:p-10">
				<p className="eyebrow">{projectsContent.hero.eyebrow}</p>
				<h1 className="max-w-[12ch] text-5xl font-semibold leading-[0.95] text-white sm:text-6xl">
					{projectsContent.hero.title}
				</h1>
				<p className="mt-4 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">{projectsContent.hero.description}</p>
				<div className="mt-8 flex flex-wrap gap-3">
					<a className="btn-primary" href={site.githubOrgUrl} target="_blank" rel="noreferrer">
						{projectsContent.hero.actions.browseGithubOrg}
					</a>
					<a className="btn-secondary" href={site.linkedinUrl} target="_blank" rel="noreferrer">
						{projectsContent.hero.actions.linkedin}
					</a>
					<a className="btn-secondary" href="/">
						{projectsContent.hero.actions.backHome}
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
					<p className="section-kicker">{projectsContent.contentModel.kicker}</p>
					<h2 className="section-title">{projectsContent.contentModel.title}</h2>
					<ul className="prose-list mt-6">
						{projectsContent.contentModel.fields.map((field) => (
							<li key={field}>{field}</li>
						))}
					</ul>
				</div>
			</section>
		</>
	);
}
