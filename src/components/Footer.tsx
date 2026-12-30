import React, { useState } from 'react';
import { isValidContact, whatsappUrl } from '../lib/contact';
import {
  ArrowUp,
  MessageCircle,
  Download,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
} from 'lucide-react';

interface FooterProps {
  onOpenDownloadProfile: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDownloadProfile }) => {
  const [quickContact, setQuickContact] = useState({ contact: '', name: '' });
  const [quickSubmitted, setQuickSubmitted] = useState(false);
  const [contactError, setContactError] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const contact = quickContact.contact.trim();
    if (!isValidContact(contact)) {
      setContactError('Enter a valid phone number or email address.');
      return;
    }
    setContactError('');
    const name = quickContact.name.trim() || 'Website visitor';
    const url = whatsappUrl(
      `Hello Royale Display, I would like a callback regarding display systems.\nName: ${name}\nContact: ${contact}`,
    );
    window.open(url, '_blank', 'noopener,noreferrer');
    setQuickSubmitted(true);
  };

  return (
    <footer
      id="contact"
      className="bg-[#111111] text-[#F2EFE9] border-t border-neutral-800 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#F2EFE9_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <div className="py-16 sm:py-24 border-b border-neutral-800/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-[1.5px] bg-[#A65439]" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#A65439] font-bold">
                    Contact Coordinates & Works
                  </span>
                </div>
                <h2 className="font-classic text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                  Get in Touch with Our Engineers
                </h2>
                <p className="text-sm text-[#C9C7C2] font-light mt-1.5 max-w-xl">
                  Reach out directly for customized showroom planning, technical
                  CAD layouts, or instant quotation assistance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="bg-[#181818] border border-neutral-800 rounded-2xl p-4.5 sm:p-5 hover:border-neutral-700 transition-colors">
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#A65439]/15 border border-[#A65439]/30 flex items-center justify-center text-[#A65439]">
                      <Phone className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">
                      Direct Phone
                    </span>
                  </div>
                  <div className="space-y-1 pl-1">
                    <div>
                      <a
                        href="tel:+918822882293"
                        className="text-sm sm:text-[15px] font-medium text-white hover:text-[#A65439] transition-colors block"
                      >
                        8822882293
                      </a>
                      <span className="text-[11px] text-neutral-400">
                        Direct Sales & Layout Planning
                      </span>
                    </div>
                    <div className="pt-1.5 border-t border-neutral-800/80">
                      <a
                        href="tel:+918898503084"
                        className="text-xs sm:text-sm font-medium text-neutral-300 hover:text-[#A65439] transition-colors block"
                      >
                        8898503084
                      </a>
                      <a
                        href="tel:+918828970860"
                        className="text-xs sm:text-sm font-medium text-neutral-300 hover:text-[#A65439] transition-colors block"
                      >
                        8828970860
                      </a>
                      <span className="text-[11px] text-neutral-400">
                        Works & Dispatch Desk
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#181818] border border-neutral-800 rounded-2xl p-4.5 sm:p-5 hover:border-neutral-700 transition-colors">
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#A65439]/15 border border-[#A65439]/30 flex items-center justify-center text-[#A65439]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">
                      Email Coordinates
                    </span>
                  </div>
                  <div className="space-y-1 pl-1">
                    <div>
                      <a
                        href="mailto:contact@royaledisplay.com"
                        className="text-sm sm:text-[15px] font-medium text-white hover:text-[#A65439] transition-colors block"
                      >
                        contact@royaledisplay.com
                      </a>
                      <span className="text-[11px] text-neutral-400">
                        Technical Proposals & Quotes
                      </span>
                    </div>
                    <div className="pt-1.5 border-t border-neutral-800/80">
                      <a
                        href="https://www.royaledisplay.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-sm font-medium text-neutral-300 hover:text-[#A65439] transition-colors block"
                      >
                        www.royaledisplay.com
                      </a>
                      <span className="text-[11px] text-neutral-400">
                        Official Web Portal
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#181818] border border-neutral-800 rounded-2xl p-4.5 sm:p-5 hover:border-neutral-700 transition-colors sm:col-span-2">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#A65439]/15 border border-[#A65439]/30 flex items-center justify-center text-[#A65439] shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">
                          Office & Manufacturing Works
                        </span>
                        <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-400">
                          <Clock className="w-3.5 h-3.5 text-[#A65439]" />
                          <span>Mon – Sat: 9:00 AM – 7:30 PM</span>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-neutral-200 font-light mt-1.5 leading-relaxed">
                        A-1, 3 rd floor Gala no 1, TTC Industrial Area, MIDC
                        Industrial Area, Pawne, Navi Mumbai, Maharashtra 400703.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#181818] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#A65439]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A65439] font-bold">
                  Direct Contact & Quick Callback
                </span>
                <span
                  className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"
                  aria-hidden="true"
                />
              </div>

              <h3 className="font-classic text-xl sm:text-2xl font-bold text-white mb-2">
                Discuss Your Showroom Layout
              </h3>

              <p className="text-xs text-[#C9C7C2] font-light leading-relaxed mb-6">
                Enter your contact details to prepare a WhatsApp request for
                drawings, pricing and catalogue specifications.
              </p>

              {quickSubmitted ? (
                <div className="p-5 rounded-2xl bg-white/5 border border-[#25D366]/40 text-center animate-fade-in space-y-2">
                  <div className="flex items-center justify-center gap-2 text-[#25D366] font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Continue your request on WhatsApp</span>
                  </div>
                  <p className="text-xs text-[#C9C7C2]">
                    Send the prepared message in WhatsApp to complete your
                    request.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-3">
                  <input
                    type="text"
                    aria-label="Your name or showroom name"
                    maxLength={120}
                    placeholder="Your Name / Showroom Name"
                    value={quickContact.name}
                    onChange={(e) =>
                      setQuickContact({ ...quickContact, name: e.target.value })
                    }
                    className="w-full bg-[#111111] border border-neutral-700/80 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#A65439] transition-colors"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      aria-label="Phone or email"
                      maxLength={180}
                      placeholder="Phone or Email"
                      value={quickContact.contact}
                      onChange={(e) =>
                        setQuickContact({
                          ...quickContact,
                          contact: e.target.value,
                        })
                      }
                      className="flex-1 bg-[#111111] border border-neutral-700/80 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#A65439] transition-colors"
                    />
                    <button
                      type="submit"

                      className="px-5 py-2.5 bg-[#A65439] hover:bg-[#8e452e] active:scale-98 text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md cursor-pointer shrink-0 disabled:opacity-50"
                    >
                      <span>Request</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {contactError && (
                    <p role="alert" className="text-xs text-red-300">
                      {contactError}
                    </p>
                  )}
                </form>
              )}

              <div className="mt-5 pt-5 border-t border-neutral-800 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={whatsappUrl(
                    'Hello Royale Display, I would like to discuss showroom display systems.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#25D366] hover:bg-[#1eb956] text-[#111111] rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#111111]" />
                  <span>WhatsApp Chat</span>
                </a>

                <button
                  onClick={onOpenDownloadProfile}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white hover:text-[#111111] text-white rounded-xl text-xs font-semibold transition-all border border-white/15 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Profile</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            © {new Date().getFullYear()}{' '}
            <span className="text-neutral-300 font-semibold">
              Royale Display
            </span>
            . All Rights Reserved. Precision Showroom Systems.
          </div>

          <div className="flex items-center gap-5 sm:gap-6 flex-wrap justify-center">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors cursor-pointer group"
              aria-label="Back to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
