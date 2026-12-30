import type { Project } from '../data/royaleData';
import { DisplayVideo } from './DisplayVideo';
export function ProjectOverview({ project }: { project: Project }) {
  return (
    <section className="grid md:grid-cols-2 gap-8 lg:gap-14 items-center border-t border-neutral-300 pt-8">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[.18em] text-[#A65439]">
          {project.projectType} · {project.year}
        </p>
        <h1 className="font-classic text-3xl sm:text-4xl leading-tight">
          {project.title}
        </h1>
        <p className="text-sm text-neutral-600 leading-relaxed">
          {project.clientName} · {project.city}
          <br />
          Display systems: {project.displaySystemsUsed.join(' · ')}
        </p>
        <p className="text-neutral-600 leading-relaxed">{project.solution}</p>
      </div>
      <div className="relative rounded-[24px] overflow-hidden bg-[#e7e2da] aspect-[5/4]">
        <img
          src={project.galleryImages?.[0] || project.image}
          alt={`${project.title} display`}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-4 right-4">
          <DisplayVideo title={project.title} videos={project.videos} />
        </div>
      </div>
    </section>
  );
}
