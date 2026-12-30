import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface StartingLogoIntroProps {
  onComplete?: () => void;
}

export const StartingLogoIntro: React.FC<StartingLogoIntroProps> = ({
  onComplete,
}) => {
  const [exiting, setExiting] = useState(false);
  const finished = useRef(false);
  const callback = useRef(onComplete);
  callback.current = onComplete;
  const finish = () => {
    if (!finished.current) {
      finished.current = true;
      setExiting(true);
    }
  };
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const fallback = window.setTimeout(finish, 9000);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <AnimatePresence onExitComplete={() => callback.current?.()}>
      {!exiting && (
        <motion.div
          key="video-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55 }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
        >
          <video
            src="/videos/royale-intro.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={finish}
            onError={finish}
            className="w-full h-full object-contain"
            aria-label="Royale Display logo animation"
          />
          <button
            type="button"
            onClick={finish}
            className="absolute bottom-6 right-6 sm:bottom-8 sm:right-10 rounded-full border border-white/30 px-5 py-2 text-xs text-white hover:bg-white/15 focus-visible:outline focus-visible:outline-white"
          >
            Skip intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
