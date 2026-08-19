import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Countdown({ onNext }) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(prev => prev - 1), 1500);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => onNext(), 500);
      return () => clearTimeout(timer);
    }
  }, [count, onNext]);

  return (
    <div className="scene" style={{ backgroundColor: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <AnimatePresence mode="wait">
        {count > 0 && (
          <motion.div
            key={count}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.5 }}
            style={{ fontFamily: 'var(--font-heading)', fontSize: '8rem', color: 'var(--dusty-rose)' }}
          >
            {count}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
