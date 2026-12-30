import { MobileSlider } from './MobileSlider';
import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

interface ProductsSectionProps {
  products: { id: string; name: string; image: string; categorySlug: string }[];
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  products,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: `All ${products.length} Products` },
    { id: 'booklet', label: 'Multi-Flap & Booklets' },
    { id: 'sliding', label: 'Sliding & 360°' },
    { id: 'freestanding', label: 'Freestanding & Pivots' },

    { id: 'compact', label: 'Compact & Swatches' },
  ];

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.categorySlug === activeCategory);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.05,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 28,
      scale: 0.97,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.2 },
    },
  };

  return (
    <section
      id="products"
      className="py-14 sm:py-18 lg:py-20 pb-12 bg-[#F2EFE9] text-[#181818] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-4xl mx-auto mb-12 sm:mb-16"
        >
          <h2 className="font-classic font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] tracking-tight leading-[1.15]">
            <span className="text-[#181818]">Generate value.</span>{' '}
            <span className="text-[#757575] font-normal sm:font-medium">
              Stand out.
            </span>
          </h2>
          <p className="font-classic font-normal text-2xl sm:text-3xl md:text-4xl text-[#8E8E8E] tracking-tight mt-1.5 sm:mt-2">
            Get a premium exhibition space.
          </p>

          <div className="rd-product-filters flex items-center justify-center gap-2 mt-8 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={activeCategory === cat.id}
                className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#181818] text-white shadow-sm'
                    : 'bg-white/70 text-[#181818]/70 hover:bg-white hover:text-[#181818] border border-neutral-200/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        <MobileSlider label="products" key={activeCategory}>
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="rd-mobile-track grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 lg:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.a
                  href={`/products/${product.id}`}
                  layout
                  key={product.id}
                  variants={cardVariants}
                  exit="exit"
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.25, ease: 'easeOut' },
                  }}
                  className="group cursor-pointer flex flex-col will-change-transform"
                >
                  <div className="relative aspect-[4/5] w-full rounded-[28px] sm:rounded-[34px] overflow-hidden bg-neutral-200 shadow-[0_6px_20px_rgba(0,0,0,0.06)] group-hover:shadow-[0_16px_36px_rgba(0,0,0,0.12)] transition-shadow duration-500">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />

                    <div className="absolute inset-0 rounded-[28px] sm:rounded-[34px] ring-1 ring-black/5 pointer-events-none" />

                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                      <div className="px-4 py-2.5 bg-white text-[#181818] rounded-full text-xs font-semibold shadow-xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <span>View Product</span>
                        <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold leading-none">
                          +
                        </span>
                      </div>
                    </div>
                  </div>

                  <h3 className="font-classic font-semibold text-base sm:text-[17px] text-[#181818] mt-3.5 tracking-tight group-hover:text-[#A65439] transition-colors pl-1">
                    {product.name}
                  </h3>
                </motion.a>
              ))}
            </AnimatePresence>
          </motion.div>
        </MobileSlider>
      </div>
    </section>
  );
};
