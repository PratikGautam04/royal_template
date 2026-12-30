import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onExploreProducts: () => void;
  onOpenDownloadProfile?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreProducts,
  onOpenDownloadProfile,
}) => {
  return (
    <div className="relative w-full min-h-screen bg-[#181818] text-white flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/insca_showroom_hero_1790594473377.jpg"
          alt="Royale Display Architectural Showroom"
          className="w-full h-full object-cover object-center filter brightness-[0.55] contrast-[1.05]"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              '/images/hero_surface_showroom_1790593563321.jpg';
          }}
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 text-center py-28 sm:py-36 flex flex-col items-center justify-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif font-bold text-3xl sm:text-5xl md:text-6xl lg:text-[72px] xl:text-[78px] text-white tracking-tight leading-[1.12] mb-8 sm:mb-10 text-balance"
        >
          Engineered to Display. Designed to Sell.
        </motion.h1>

        <p className="text-xs tracking-widest uppercase mb-4">
          ROYALE DISPLAY® | ENGINEERED DISPLAY SYSTEMS
        </p>
        <p className="max-w-2xl text-base sm:text-lg mb-8">
          Precision-engineered display systems for laminates, louvers,
          decorative surfaces, plywood, doors and beyond.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              onExploreProducts();
            }}
            className="inline-flex items-center gap-3.5 px-7 py-3.5 bg-white text-[#181818] rounded-full text-sm font-semibold shadow-2xl hover:bg-neutral-100 active:scale-98 transition-all duration-200 group cursor-pointer"
          >
            <span>Explore Our Products</span>
            <span className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold leading-none transition-transform group-hover:rotate-90 duration-300">
              +
            </span>
          </a>
          <button
            onClick={onOpenDownloadProfile}
            className="inline-flex items-center gap-3.5 px-7 py-3.5 bg-white text-[#181818] rounded-full text-sm font-semibold shadow-2xl hover:bg-neutral-100 transition-all duration-200 cursor-pointer ml-2 mt-3"
          >
            Request Catalogue
          </button>
        </motion.div>
        <p className="mt-8 text-xs tracking-widest">
          MADE IN INDIA | BUILT FOR THE WORLD
        </p>
      </div>
    </div>
  );
};
