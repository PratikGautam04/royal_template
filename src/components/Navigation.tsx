import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavigationProps {
  onOpenDownloadProfile?: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  onOpenDownloadProfile,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-5xl mx-auto w-full pointer-events-auto">
          <nav className="bg-white/95 backdrop-blur-md text-[#181818] rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.12)] border border-neutral-200/80 px-6 sm:px-8 py-2.5 sm:py-3 flex items-center justify-between transition-all">
            <div className="hidden lg:flex items-center gap-6 lg:gap-8 text-[13px] font-medium tracking-normal text-[#181818]/90">
              <a
                href="/#about"
                className="hover:text-[#A65439] transition-colors"
              >
                About Us
              </a>
              <a
                href="/#why-us"
                className="hover:text-[#A65439] transition-colors"
              >
                Why Us
              </a>
              <a
                href="/#products"
                className="hover:text-[#A65439] transition-colors"
              >
                Our Products
              </a>
            </div>

            <a
              href="/#"
              className="flex items-center justify-center px-2 group cursor-pointer focus:outline-hidden"
              aria-label="Royale Display Home"
            >
              <span className="font-roman text-lg sm:text-xl md:text-2xl font-bold tracking-[0.2em] uppercase text-[#181818] group-hover:text-[#A65439] transition-colors">
                ROYALE
              </span>
            </a>

            <div className="flex items-center gap-6 lg:gap-8">
              <div className="hidden lg:flex items-center gap-6 lg:gap-8 text-[13px] font-medium tracking-normal text-[#181818]/90">
                <a
                  href="/#clients"
                  className="hover:text-[#A65439] transition-colors"
                >
                  Clientele
                </a>
                <a
                  href="/#projects"
                  className="hover:text-[#A65439] transition-colors"
                >
                  Projects
                </a>
                <a
                  href="/#contact"
                  className="hover:text-[#A65439] transition-colors"
                >
                  Contact Us
                </a>
              </div>

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-1 lg:hidden text-[#181818] hover:text-[#A65439] transition-colors focus:outline-hidden"
                aria-label="Open mobile menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#181818] text-white flex flex-col justify-between p-8 pt-20 animate-fade-in lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 text-white/80 hover:text-white"
            aria-label="Close menu"
          >
            <X className="w-7 h-7" />
          </button>

          <div className="space-y-6">
            <div className="text-xs font-mono tracking-widest text-neutral-400 uppercase">
              ROYALE DISPLAY / SHOWROOM SYSTEMS
            </div>
            <nav className="flex flex-col space-y-4">
              {[
                { label: 'About Us', href: '/#about' },
                { label: 'Why Us', href: '/#why-us' },
                { label: 'Our Products', href: '/#products' },
                { label: 'Clientele', href: '/#clients' },
                { label: 'Showroom Projects', href: '/#projects' },
                { label: 'Contact Us', href: '/#contact' },
              ].map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-editorial text-2xl tracking-wide uppercase hover:text-[#A65439] transition-colors flex items-center justify-between border-b border-white/10 pb-3"
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-mono text-white/40">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            {onOpenDownloadProfile && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDownloadProfile();
                }}
                className="w-full py-3.5 bg-white text-[#181818] rounded-full text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2"
              >
                <span>Request Catalogue</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
            <div className="text-[11px] text-center text-white/40 font-mono">
              Engineering Surface Displays Since 2005
            </div>
          </div>
        </div>
      )}
    </>
  );
};
