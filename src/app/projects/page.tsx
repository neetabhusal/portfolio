import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects — Visual Communication Student",
  description: "A selection of my recent design projects.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <div className="mb-16">
        <p className="text-sm font-medium uppercase tracking-widest text-zinc-400">
          Work
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
          Selected Projects
        </h1>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-zinc-500">
          A collection of projects from my coursework and personal explorations
          in visual communication.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
