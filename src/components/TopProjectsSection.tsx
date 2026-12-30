import React, { useState, useRef } from 'react';
import { Project } from '../data/royaleData';
import { ArrowLeft, ArrowRight, Building2, Layers } from 'lucide-react';

interface TopProjectsSectionProps {
  projects: Project[];
}

export const TopProjectsSection: React.FC<TopProjectsSectionProps> = ({
  projects,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const matchesFilter = (project: Project, filter: string) => {
    const type = project.projectType.toLowerCase();
    const title = project.title.toLowerCase();
    switch (filter) {
      case 'pavilion':
        return (
          type.includes('pavilion') ||
          type.includes('centre') ||
          title.includes('pavilion')
        );
      case 'galleria':
        return ['galleria', 'lounge', 'studio'].some((word) =>
          type.includes(word),
        );
      case 'atelier':
        return ['veneer', 'atelier', 'concept'].some((word) =>
          type.includes(word),
        );
      default:
        return true;
    }
  };
  const filterTabs = [
    { id: 'all', label: 'View All Projects' },
    { id: 'pavilion', label: 'Flagship Pavilions' },
    { id: 'galleria', label: 'Surface Gallerias' },
    { id: 'atelier', label: 'Veneer Studios' },
  ].map((tab) => ({
    ...tab,
    count: projects.filter((project) => matchesFilter(project, tab.id)).length,
  }));
  const filteredProjects = projects.filter((project) =>
    matchesFilter(project, activeFilter),
  );

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -420, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 420, behavior: 'smooth' });
    }
  };

  // Top featured flagship project

  return (
    <section
      id="projects"
      className="py-14 sm:py-18 lg:py-20 pb-12 bg-[#F2EFE9] text-[#181818] overflow-hidden border-t border-neutral-300/40"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#A65439]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#A65439] font-semibold">
                Our Showroom Projects
              </span>
            </div>

            <h2 className="font-classic font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] tracking-tight leading-[1.12] text-[#181818] text-balance">
              <span>Exceptional Displays.</span>{' '}
              <br className="hidden sm:block" />
              <span className="text-[#757575] font-normal sm:font-medium">
                Extraordinary Spaces.
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6">
            <p className="max-w-md text-sm sm:text-base text-neutral-600 font-normal leading-relaxed">
              Discover how Royale Display transforms surface collections into
              premium showroom experiences.
            </p>

            <div className="hidden sm:flex items-center gap-2 self-start sm:self-auto shrink-0">
              <button
                onClick={scrollLeft}
                className="w-11 h-11 rounded-full bg-white hover:bg-neutral-900 hover:text-white text-[#181818] shadow-md border border-neutral-200/80 flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer group"
                aria-label="Previous project"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              </button>
              <button
                onClick={scrollRight}
                className="w-11 h-11 rounded-full bg-white hover:bg-neutral-900 hover:text-white text-[#181818] shadow-md border border-neutral-200/80 flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer group"
                aria-label="Next project"
              >
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-10 overflow-x-auto no-scrollbar pb-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveFilter(tab.id);
                scrollContainerRef.current?.scrollTo({ left: 0 });
              }}
              aria-pressed={activeFilter === tab.id}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer shrink-0 flex items-center gap-2 ${
                activeFilter === tab.id
                  ? 'bg-[#181818] text-white shadow-md'
                  : 'bg-white/80 text-neutral-700 hover:bg-white hover:text-black border border-neutral-200/70'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  activeFilter === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-neutral-100 text-neutral-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div
          ref={scrollContainerRef}
          className="rd-project-track flex items-stretch gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-4 pt-2 -mx-6 px-6 sm:-mx-10 sm:px-10 lg:-mx-14 lg:px-14"
        >
          {filteredProjects.map((project) => (
            <a
              key={project.id}
              href={`/projects/${project.id}`}
              className="w-[300px] sm:w-[380px] lg:w-[410px] shrink-0 group cursor-pointer flex flex-col bg-white rounded-[32px] sm:rounded-[36px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-neutral-200/70 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-500"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-neutral-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-black/60 backdrop-blur-md text-white text-[11px] font-mono px-3 py-1 rounded-full uppercase tracking-wider">
                    {project.city}
                  </span>
                  <span className="bg-white/90 backdrop-blur-md text-[#181818] text-[11px] font-semibold px-2.5 py-1 rounded-full font-mono">
                    {project.year}
                  </span>
                </div>

                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                  <div className="px-4 py-2.5 bg-white text-[#181818] rounded-full text-xs font-semibold shadow-xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span>View Project</span>
                    <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold leading-none group-hover:rotate-90 transition-transform duration-300">
                      +
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex flex-col justify-between grow bg-white">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#A65439] uppercase tracking-wider mb-2 font-semibold">
                    <Building2 className="w-3.5 h-3.5" />
                    <span className="truncate">{project.clientName}</span>
                  </div>

                  <h3 className="font-classic font-bold text-lg sm:text-xl text-[#181818] tracking-tight group-hover:text-[#A65439] transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-[13px] text-neutral-600 line-clamp-2 leading-relaxed">
                    {project.projectType} · {project.city}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-neutral-500 font-mono text-[11px]">
                    <Layers className="w-3.5 h-3.5 text-[#A65439]" />
                    <span>{project.year}</span>
                  </div>

                  <span className="text-[#A65439] font-medium text-[11px] group-hover:underline">
                    Case study →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
