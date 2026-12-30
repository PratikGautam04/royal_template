import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();

  // Fluid spring physics for silky-smooth response across all devices
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-black/5 pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-gradient-to-r from-[#A65439] via-[#C87459] to-[#A65439] origin-left shadow-[0_1px_10px_rgba(166,84,57,0.5)]"
        style={{ scaleX }}
      />
    </div>
  );
};
