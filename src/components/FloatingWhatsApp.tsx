import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { whatsappUrl } from '../lib/contact';

interface FloatingWhatsAppProps {
  currentProductName?: string | null;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  currentProductName,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const message = currentProductName
    ? `Hello Royale Display, I’m interested in the ${currentProductName}. Please share more details.`
    : `Hello Royale Display, I would like to enquire about your display systems.`;

  const url = whatsappUrl(message);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {showTooltip && (
        <div className="mb-2 p-3 bg-[#181818] text-[#F2EFE9] border border-white/20 text-xs shadow-xl max-w-xs animate-fade-in relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-white/50 hover:text-white"
            aria-label="Dismiss message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="text-[10px] font-mono text-[#25D366] uppercase font-bold mb-1">
            Royale Direct Desk
          </div>
          <p className="text-[11px] leading-relaxed">
            Need urgent dimension specs or quotation for an upcoming showroom
            handover?
          </p>
        </div>
      )}

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        className="w-13 h-13 rounded-full bg-[#25D366] text-[#181818] flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-white/90 group focus:outline-hidden"
        aria-label="Chat on WhatsApp with Royale Display"
      >
        <MessageCircle className="w-7 h-7 text-[#181818] fill-current" />

        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-[#A65439] rounded-full border-2 border-white animate-pulse" />
      </a>
    </div>
  );
};
