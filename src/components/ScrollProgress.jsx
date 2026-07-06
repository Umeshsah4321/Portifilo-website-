import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="position-fixed top-0 start-0 right-0"
      style={{
        scaleX,
        height: '4px',
        background: 'linear-gradient(90deg, var(--primary), var(--accent), var(--secondary))',
        zIndex: 1050,
        transformOrigin: '0%',
        width: '100%'
      }}
    />
  );
};

export default ScrollProgress;
