import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time (in a real app, this would wait for assets/fonts to load)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center"
          style={{ background: 'var(--bg-dark)', zIndex: 9999 }}
        >
          <div className="position-relative d-flex justify-content-center align-items-center" style={{ width: '120px', height: '120px' }}>
            <motion.div
              className="position-absolute w-100 h-100 rounded-circle"
              style={{ border: '4px solid transparent', borderTopColor: 'var(--primary)', borderRightColor: 'var(--secondary)' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="position-absolute rounded-circle"
              style={{ width: '80%', height: '80%', border: '4px solid transparent', borderBottomColor: 'var(--accent)', borderLeftColor: 'var(--primary)' }}
              animate={{ rotate: -360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
            <h2 className="text-gradient fw-bold fs-3 mb-0 m-0">US</h2>
          </div>
          <motion.h4 
            className="text-secondary mt-4 fw-light tracking-wider"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Loading...
          </motion.h4>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
