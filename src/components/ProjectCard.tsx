import type { CmsProject } from "../lib/projects";

interface Props {
	project: CmsProject;
}

export default function ProjectCard({ project }: Props) {
	const isExternal = project.githubLink.startsWith("http");
	const detailUrl = `/projects/${project._id}/`;
	const imageUrl = project.image?.url;
	const imageAlt = project.image?.alt ?? project.name;

	return (
		<article className="panel group relative flex h-full flex-col overflow-hidden p-6">
			{imageUrl ? (
				<div className="mb-6 overflow-hidden rounded-[1.4rem] border border-slate-300/10 bg-slate-900/70">
					<img className="aspect-[16/10] h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]" src={imageUrl} alt={imageAlt} loading="lazy" />
				</div>
			) : null}

			<div className="mb-4 flex items-center justify-between gap-3">
				<p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">CMS project</p>
				<span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-emerald-200">
					Live
				</span>
			</div>

			<h3 className="text-2xl font-semibold text-white">{project.name}</h3>
			<p className="mt-3 flex-1 text-sm leading-7 text-slate-300 sm:text-base">{project.description}</p>

			<div className="mt-6 flex flex-wrap gap-3">
				<a
					className="btn-secondary"
					href={detailUrl}
				>
					View project
				</a>
				<a
					className="btn-ghost"
					href={project.githubLink}
					target={isExternal ? "_blank" : undefined}
					rel={isExternal ? "noreferrer" : undefined}
				>
					Open GitHub
				</a>
			</div>
		</article>
	);
}
