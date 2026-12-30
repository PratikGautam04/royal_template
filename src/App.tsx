/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { setPageMetadata } from './lib/seo';
import { MotionConfig } from 'framer-motion';
import { PRODUCTS, PROJECTS } from './data/royaleData';
import { GALLERIES } from './data/productGallery';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { StatisticsWhyUsSection } from './components/StatisticsWhyUsSection';
import { ProductsSection } from './components/ProductsSection';
import { ProductPage } from './components/ProductPage';
import { ClienteleSection } from './components/ClienteleSection';
import { TopProjectsSection } from './components/TopProjectsSection';
import { ProjectPage } from './components/ProjectPage';
import { TestimonialsSection } from './components/TestimonialsSection';
import { DownloadProfileModal } from './components/DownloadProfileModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { StartingLogoIntro } from './components/StartingLogoIntro';
import { ScrollProgressBar } from './components/ScrollProgressBar';

const productCards = GALLERIES.map(({ id, name, cover, categorySlug }) => ({
  id,
  name,
  image: cover,
  categorySlug,
}));

export default function App() {
  const { pathname, hash } = window.location;
  const productId = pathname.match(/^\/products\/([^/]+)\/?$/)?.[1];
  const projectId = pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
  const isHome = pathname === '/';
  const [introActive, setIntroActive] = useState(isHome && !hash);
  const [profileOpen, setProfileOpen] = useState(false);
  useEffect(() => {
    if (!isHome && !productId && !projectId)
      setPageMetadata(
        'Page not found | Royale Display',
        'Explore Royale Display products and projects.',
        undefined,
        true,
      );
  }, [isHome, productId, projectId]);
  const openProfile = () => setProfileOpen(true);
  const exploreProducts = () =>
    document.getElementById('products')?.scrollIntoView();
  const productName =
    GALLERIES.find((gallery) => gallery.id === productId)?.name ??
    PRODUCTS.find((product) => product.id === productId)?.name;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F2EFE9] text-[#181818] selection:bg-[#A65439] selection:text-white">
        <ScrollProgressBar />
        {introActive && (
          <StartingLogoIntro onComplete={() => setIntroActive(false)} />
        )}
        <Navigation onOpenDownloadProfile={openProfile} />
        {productId ? (
          <ProductPage id={productId} />
        ) : projectId ? (
          <ProjectPage id={projectId} />
        ) : isHome ? (
          <main id="main-content">
            <Hero
              onExploreProducts={exploreProducts}
              onOpenDownloadProfile={openProfile}
            />
            <AboutSection onRequestCatalog={openProfile} />
            <StatisticsWhyUsSection />
            <ProductsSection products={productCards} />
            <ClienteleSection />
            <TopProjectsSection projects={PROJECTS} />
            <TestimonialsSection />
          </main>
        ) : (
          <main className="pt-40 pb-24 px-8 text-center">
            <h1 className="font-classic text-5xl mb-5">Page not found</h1>
            <a href="/" className="underline">
              Return to homepage
            </a>
          </main>
        )}
        <Footer onOpenDownloadProfile={openProfile} />
        <FloatingWhatsApp currentProductName={productName} />
        {profileOpen && (
          <DownloadProfileModal onClose={() => setProfileOpen(false)} />
        )}
      </div>
    </MotionConfig>
  );
}
