import { content } from "../data/content";
import type { CmsProject } from "../lib/projects";
import * as es from "@wix/essentials";

interface Props {
  project: CmsProject;
}

const statusBadgeClasses: Record<CmsProject["status"], string> = {
  archived: "border-white/20 bg-white/10 text-white",
  planned: "border-red-300/20 bg-red-400/10 text-red-200",
  wip: "border-yellow-300/20 bg-yellow-400/10 text-yellow-200",
  live: "border-emerald-300/20 bg-emerald-400/10 text-emerald-200",
};

const ProjectImage = ({
  imageUrl,
  imageAlt,
}: {
  imageUrl?: string;
  imageAlt?: string;
}) => {
  if (!imageUrl) return null;

  return (
    <div className="mb-6 overflow-hidden rounded-[1.4rem] border border-slate-300/10 bg-slate-900/70">
      <img
        className="aspect-[16/10] h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        src={imageUrl}
        alt={imageAlt}
        loading="lazy"
      />
    </div>
  );
};

const ProjectStatusBadge = ({ status }: { status: CmsProject["status"] }) => {
  const statusBadgeClass =
    statusBadgeClasses[status] ??
    "border-slate-300/20 bg-slate-400/10 text-slate-200";
  const statusLabel =
    content.components.projectCard.statusLabels[status] ?? status.toUpperCase();

  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <span
        className={`rounded-full border px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] ${statusBadgeClass}`}
      >
        {statusLabel}
      </span>
    </div>
  );
};

const ProjectActions = ({
  githubLink,
  detailUrl,
}: {
  githubLink: string;
  detailUrl: string;
}) => {
  const isExternal = githubLink.startsWith("http");

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <a className="btn-secondary" href={detailUrl}>
        {content.components.projectCard.actions.viewProject}
      </a>
      <a
        className="btn-ghost"
        href={githubLink}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
      >
        {content.components.projectCard.actions.openGithub}
      </a>
    </div>
  );
};

export default function ProjectCard({ project }: Props) {
  const detailUrl = `/projects/${project._id}/`;
  const imageUrl = project.image?.url;
  const imageAlt = project.image?.alt ?? project.name;

  return (
    <article className="panel group relative flex h-full flex-col overflow-hidden p-6">
      <ProjectImage imageUrl={imageUrl} imageAlt={imageAlt} />
      <ProjectStatusBadge status={project.status} />

      <h3 className="text-2xl font-semibold text-white">{project.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-300 sm:text-base">
        {project.description}
      </p>

      <ProjectActions githubLink={project.githubLink} detailUrl={detailUrl} />
    </article>
  );
}
