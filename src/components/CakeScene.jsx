import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CakeScene({ selectedCake, onNext }) {
  const [textState, setTextState] = useState(0); // 0: none, 1: wait, 2: missing

  useEffect(() => {
    const t1 = setTimeout(() => setTextState(1), 1500);
    const t2 = setTimeout(() => setTextState(2), 3000);
    const t3 = setTimeout(() => onNext(), 4500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onNext]);

  const cakeColors = {
    chocolate: { base: '#5D3A1A', mid: '#7B4F2C', top: '#3E2316' },
    vanilla: { base: '#FFF5E1', mid: '#F5E6D0', top: '#E8D5B7' },
    strawberry: { base: '#FFB5B5', mid: '#FF8A8A', top: '#E06060' },
    butterscotch: { base: '#D4A843', mid: '#C6953B', top: '#A67C32' },
    cheesecake: { base: '#FFF8DC', mid: '#FFEAA7', top: '#DFC57B' },
    karela: { base: '#7CB342', mid: '#558B2F', top: '#33691E' }
  };

  const colors = cakeColors[selectedCake?.id] || cakeColors.vanilla;

  return (
    <div className="scene" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, type: 'spring' }}
        style={{ width: '200px', height: '180px', position: 'relative' }}
      >
        {/* Base Layer */}
        <div style={{
          position: 'absolute', bottom: 0, width: '200px', height: '70px',
          backgroundColor: colors.base, borderRadius: '10px 10px 20px 20px',
          boxShadow: 'inset -10px -10px 20px rgba(0,0,0,0.1)'
        }} />
        
        {/* Middle Layer */}
        <div style={{
          position: 'absolute', bottom: '70px', left: '10px', width: '180px', height: '60px',
          backgroundColor: colors.mid, borderRadius: '10px',
          boxShadow: 'inset -10px -10px 20px rgba(0,0,0,0.1)'
        }} />

        {/* Top Frosting */}
        <div style={{
          position: 'absolute', bottom: '110px', left: '5px', width: '190px', height: '50px',
          backgroundColor: colors.top, borderRadius: '25px 25px 10px 10px'
        }}>
          {/* Frosting Drips */}
          {[10, 40, 80, 120, 160].map((left, i) => (
            <div key={i} style={{
              position: 'absolute', top: '20px', left: `${left}px`,
              width: '20px', height: `${20 + (i%3)*15}px`,
              backgroundColor: colors.top, borderRadius: '10px'
            }} />
          ))}
        </div>
      </motion.div>

      <div style={{ height: '50px', marginTop: '2rem' }}>
        <AnimatePresence mode="wait">
          {textState === 1 && (
            <motion.p
              key="wait"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--muted-brown)' }}
            >
              Wait...
            </motion.p>
          )}
          {textState === 2 && (
            <motion.p
              key="missing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--warm-brown)' }}
            >
              Something is missing.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
