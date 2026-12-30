import { ProjectOverview } from './ProjectOverview';
import { ProductGallery, ProductLightbox } from './ProductGallery';
import { useEffect, useState } from 'react';
import { PROJECTS } from '../data/royaleData';
import { whatsappUrl } from '../lib/contact';
import { setPageMetadata } from '../lib/seo';
import { MapPin, MessageCircle, Calendar } from 'lucide-react';
export function ProjectPage({ id }: { id: string }) {
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const project = PROJECTS.find((p) => p.id === id);
  useEffect(() => {
    setPageMetadata(
      project
        ? `${project.title} | Royale Display`
        : 'Project not found | Royale Display',
      project?.solution || 'Explore Royale Display showroom projects.',
      project?.image,
      !project,
    );
  }, [project]);
  if (!project)
    return (
      <main className="pt-40 pb-24 text-center">
        <h1>Project not found</h1>
        <a href="/#projects">Back to projects</a>
      </main>
    );
  const whatsappMessage = `Hello Royale Display, I am reviewing your showroom project: "${project.title}" for ${project.clientName} (${project.city}). I would like to consult on an upcoming showroom project.`;

  return (
    <main className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-28 sm:pt-36 pb-20">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap gap-3 text-xs text-neutral-500 mb-8"
      >
        <a href="/">Home</a>
        <span>/</span>
        <a href="/#projects">Projects</a>
        <span>/</span>
        <span>{project.title}</span>
      </nav>
      <div className="w-full">
        <div className=" border-b border-neutral-100 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-[#A65439] tracking-widest uppercase">
              SHOWROOM PROJECT {project.number}
            </span>
            <span className="text-neutral-300">/</span>
            <span className="text-xs font-medium uppercase tracking-wider text-neutral-600">
              {project.clientName} · {project.city}
            </span>
          </div>

          <a href="/#projects" className="text-xs underline shrink-0">
            Back to projects
          </a>
        </div>

        <div className="py-6 space-y-8">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-[22px] overflow-hidden bg-neutral-900 border border-neutral-200 shadow-sm">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 sm:p-6 bg-neutral-50 rounded-2xl border border-neutral-200 text-xs font-mono">
            <div>
              <div className="text-neutral-400 uppercase text-[11px] mb-1">
                Client Partner
              </div>
              <div className="font-bold text-[#181818] text-sm">
                {project.clientName}
              </div>
            </div>
            <div>
              <div className="text-neutral-400 uppercase text-[11px] mb-1">
                Location
              </div>
              <div className="font-bold text-[#181818] text-sm flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#A65439]" />
                <span>{project.city}</span>
              </div>
            </div>
            <div>
              <div className="text-neutral-400 uppercase text-[11px] mb-1">
                Scale / Format
              </div>
              <div className="font-bold text-[#181818] text-sm truncate">
                {project.projectType.split('(')[0]}
              </div>
            </div>
            <div>
              <div className="text-neutral-400 uppercase text-[11px] mb-1">
                Year / Execution
              </div>
              <div className="font-bold text-[#A65439] text-sm flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{project.year}</span>
              </div>
            </div>
          </div>

          <ProjectOverview project={project} />

          {!!project.galleryImages?.length && (
            <ProductGallery
              name={project.title}
              title="Installation Details & Interior Gallery"
              sectionId="installation-gallery"
              images={project.galleryImages}
              onSelect={setActiveImage}
            />
          )}
          {activeImage !== null && !!project.galleryImages?.length && (
            <ProductLightbox
              name={project.title}
              images={project.galleryImages}
              active={activeImage}
              onChange={setActiveImage}
              onClose={() => setActiveImage(null)}
            />
          )}

          <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-classic font-bold text-base text-[#181818]">
                Planning a showroom with similar requirements?
              </div>
              <div className="text-xs text-neutral-500 mt-0.5">
                Our team can prepare custom display layouts based on your room
                dimensions.
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href={whatsappUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] text-white rounded-full text-xs font-semibold shadow-sm hover:bg-[#20bd5a] transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <button
                onClick={() => window.location.assign('/#contact')}
                className="px-6 py-3 bg-[#181818] text-white rounded-full text-xs font-semibold hover:bg-[#A65439] transition-all cursor-pointer w-full sm:w-auto shadow-md"
              >
                Inquire For Showroom
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
