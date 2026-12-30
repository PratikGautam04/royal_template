import { MobileSlider } from './MobileSlider';
import React from 'react';
import { motion } from 'framer-motion';
import { StatItem, INITIAL_STATS } from '../data/royaleData';

interface AboutSectionProps {
  stats?: StatItem[];
  onDiscoverMore?: () => void;
  onRequestCatalog?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  stats = INITIAL_STATS,
  onDiscoverMore,
  onRequestCatalog,
}) => {
  const showroomImages = [
    {
      src: '/images/about_showroom_table_1790596378745.jpg',
      alt: 'Luxury architectural surface showroom discussion area with olive tree',
    },
    {
      src: '/images/about_showroom_corridor_1790596403445.jpg',
      alt: 'High-density corridor laminate display gallery',
    },
    {
      src: '/images/about_showroom_library_1790596421311.jpg',
      alt: 'Precision architectural surface swatch library',
    },
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-32 bg-[#F7F5EF] text-[#181818] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="rd-about-grid grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="xl:col-span-5 flex flex-col items-start justify-center pr-0 lg:pr-4"
          >
            <p className="text-base sm:text-lg md:text-[19px] text-[#222222] font-normal leading-relaxed mb-6 sm:mb-8 max-w-md">
              ABOUT ROYALE DISPLAY®
            </p>

            <h2 className="font-serif font-bold text-3xl sm:text-5xl xl:text-[clamp(36px,4.3vw,64px)] text-[#181818] tracking-tight leading-[1.06] mb-8 sm:mb-10 text-balance">
              Where Precision Engineering Meets Premium Showrooms.
            </h2>

            <div className="text-sm sm:text-base leading-relaxed space-y-4 mb-8">
              <p>
                Royale Display® is a specialised manufacturer of engineered
                display systems for laminates, louvers, decorative panels,
                plywood, MDF, doors, wooden flooring and architectural surfaces.
              </p>
              <p>
                With over a decade of industry experience, we combine
                engineering expertise, innovative mechanisms and premium
                craftsmanship to create display solutions that enhance showroom
                experiences.
              </p>
              <p>
                <strong>In-House Production &amp; Finishing</strong>
                <br />
                From precision fabrication to powder coating, our in-house
                manufacturing facility ensures consistent quality, durable
                finishes and long-term performance.
              </p>
              <p>
                <strong>Engineered for Performance.</strong>
                <br />
                We develop functional, durable and aesthetically refined display
                systems to meet evolving showroom requirements.
              </p>
              <p>
                <strong>Our Vision</strong>
                <br />
                To redefine the way surfaces are displayed through innovation,
                engineering excellence and uncompromising quality.
              </p>
              <p>MADE IN INDIA | BUILT FOR THE WORLD.</p>
            </div>

            <button
              onClick={onRequestCatalog || onDiscoverMore}
              className="inline-flex items-center gap-3.5 px-7 py-3.5 bg-[#181818] text-white rounded-full text-sm font-semibold shadow-md hover:bg-black active:scale-98 transition-all duration-200 group cursor-pointer"
            >
              <span>Request Catalogue</span>
              <span className="w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center text-xs font-bold leading-none transition-transform group-hover:rotate-90 duration-300">
                +
              </span>
            </button>
          </motion.div>

          <div className="xl:col-span-7 rd-about-gallery min-w-0 w-full py-8">
            <MobileSlider label="statistics" className="rd-stat-slider">
              <div
                className="rd-mobile-track rd-about-stats grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-5 mb-10"
                aria-label="Royale Display statistics"
              >
                {stats.slice(0, 3).map((stat) => (
                  <div
                    key={stat.id}
                    className="border-t border-[#CDAA65] pt-3 min-w-0"
                  >
                    <div className="font-serif font-bold text-2xl sm:text-3xl text-[#181818] leading-tight">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[11px] font-semibold tracking-wider text-[#8B692F] uppercase">
                      {stat.label}
                    </div>
                    <div className="mt-1 text-xs text-neutral-600 leading-snug">
                      {stat.sublabel}
                    </div>
                  </div>
                ))}
              </div>
            </MobileSlider>
            <MobileSlider label="showroom images">
              <div className="rd-mobile-track rd-about-images grid grid-cols-2 items-center gap-3 sm:gap-5">
                {showroomImages.map((img, index) => (
                  <motion.div
                    key={index}
                    className="w-full min-w-0 rounded-[36px] sm:rounded-[42px] overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.08)] bg-neutral-200 group relative shrink-0"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover object-center filter brightness-[0.98] group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                ))}
              </div>
            </MobileSlider>
          </div>
        </div>
      </div>
    </section>
  );
};
