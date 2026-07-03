import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-zinc-100 border border-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-[4/3] bg-gradient-to-br from-zinc-200 to-zinc-100 flex items-center justify-center">
        <span className="text-6xl font-bold text-zinc-300 select-none">
          {project.title.charAt(0)}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-zinc-900">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 line-clamp-2">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
