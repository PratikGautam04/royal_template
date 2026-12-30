import { MobileSlider } from './MobileSlider';
import { motion } from 'framer-motion';

export function StatisticsWhyUsSection() {
  return (
    <section
      id="why-us"
      className="py-20 sm:py-28 lg:py-36 bg-[#ECE8E1] text-[#181818] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-start lg:sticky lg:top-32"
          >
            <p className="text-xs uppercase tracking-widest mb-4">
              THE ROYALE STANDARD
            </p>
            <h2 className="font-classic font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[76px] xl:text-[84px] text-[#181818] tracking-tight leading-[1.06]">
              Precision. <br />
              Innovation. <br />
              Perfection.
            </h2>

            <p className="mt-8 sm:mt-10 text-base sm:text-lg text-neutral-500 font-normal leading-relaxed max-w-md">
              From raw material to final installation, every detail reflects our
              commitment to engineering excellence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col gap-5 sm:gap-6"
          >
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="bg-[#181818] text-white rounded-[32px] sm:rounded-[38px] p-8 sm:p-11 lg:p-12 shadow-[0_16px_36px_rgba(0,0,0,0.14)] flex flex-col sm:flex-row sm:items-center justify-between gap-8 group"
            >
              <div className="shrink-0">
                <div className="font-classic font-bold text-6xl sm:text-7xl md:text-8xl tracking-tight text-white leading-none">
                  01
                </div>
                <div className="text-sm sm:text-base text-neutral-300 font-medium tracking-normal mt-3">
                  Precision Fabrication
                </div>
              </div>

              <div className="sm:max-w-xs md:max-w-sm sm:border-l sm:border-white/15 sm:pl-8">
                <p className="text-sm sm:text-[15px] text-neutral-300 font-light leading-relaxed">
                  Engineered for accuracy, strength and structural integrity.
                </p>
              </div>
            </motion.div>

            <MobileSlider label="engineering benefits">
              <div className="rd-mobile-track grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-[32px] sm:rounded-[36px] p-8 sm:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between min-h-[210px] group border border-black/5"
                >
                  <div className="font-classic font-bold text-5xl sm:text-6xl text-[#181818] tracking-tight leading-none group-hover:text-[#A65439] transition-colors">
                    02
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#181818]/80 font-medium leading-snug mt-6 max-w-[200px]">
                    In-House Powder Coating — Superior surface finishing for
                    durability and premium aesthetics.
                  </p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-[32px] sm:rounded-[36px] overflow-hidden min-h-[210px] shadow-[0_6px_24px_rgba(0,0,0,0.06)] group border border-black/5 flex flex-col justify-end p-8 sm:p-9"
                >
                  <img
                    src="/images/project_flagship_gallery_1790593618404.jpg"
                    alt="Showroom precision detail"
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

                  <div className="relative z-10">
                    <h3 className="font-classic font-bold text-xl sm:text-2xl text-white tracking-tight drop-shadow-sm">
                      Quality matters. Perfection to the core.
                    </h3>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-[32px] sm:rounded-[36px] p-8 sm:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between min-h-[210px] group border border-black/5"
                >
                  <div className="font-classic font-bold text-5xl sm:text-6xl text-[#181818] tracking-tight leading-none group-hover:text-[#A65439] transition-colors">
                    03
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#181818]/80 font-medium leading-snug mt-6 max-w-[200px]">
                    Advanced Mechanisms — Designed for smooth operation,
                    functionality and long-term reliability.
                  </p>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-[32px] sm:rounded-[36px] p-8 sm:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between min-h-[210px] group border border-black/5"
                >
                  <div className="font-classic font-bold text-5xl sm:text-6xl text-[#181818] tracking-tight leading-none group-hover:text-[#A65439] transition-colors">
                    04
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#181818]/80 font-medium leading-snug mt-6 max-w-[220px]">
                    Quality Control — Meticulous attention to every detail, from
                    manufacturing to final dispatch.
                  </p>
                </motion.div>
              </div>
            </MobileSlider>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
