import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function FinalCelebration() {
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    const colors = ['#C98282', '#B76E79', '#C6A15B', '#F4D3BD', '#8B7068', '#EAD9C7'];
    const shapes = ['square', 'circle', 'rect'];
    const pieces = Array.from({ length: 55 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 3,
      size: Math.random() * 8 + 5,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      rotation: Math.random() * 360
    }));

    setConfetti(pieces);

    const cleanup = setTimeout(() => {
      setConfetti([]);
    }, 6000);

    return () => clearTimeout(cleanup);
  }, []);

  const getShapeStyle = (piece) => {
    const base = {
      position: 'fixed',
      left: `${piece.x}%`,
      top: '-20px',
      backgroundColor: piece.color,
      zIndex: 1000,
      pointerEvents: 'none'
    };
    if (piece.shape === 'circle') {
      return { ...base, width: piece.size, height: piece.size, borderRadius: '50%' };
    }
    if (piece.shape === 'rect') {
      return { ...base, width: piece.size * 0.6, height: piece.size * 1.4, borderRadius: '2px' };
    }
    return { ...base, width: piece.size, height: piece.size, borderRadius: '1px' };
  };

  return (
    <div className="scene" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', overflow: 'hidden', position: 'relative', padding: '2rem 1rem' }}>
      {/* Confetti */}
      {confetti.map(c => (
        <motion.div
          key={c.id}
          style={getShapeStyle(c)}
          initial={{ rotate: c.rotation, y: 0 }}
          animate={{
            y: '110vh',
            rotate: c.rotation + 720,
          }}
          transition={{
            duration: c.duration,
            delay: c.delay,
            ease: 'linear'
          }}
        />
      ))}

      <motion.div
        style={{ textAlign: 'center', zIndex: 10, maxWidth: '550px' }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', color: 'var(--warm-brown)', marginBottom: '1.5rem' }}>
          Birthday successfully celebrated.
        </h2>

        <motion.p
          style={{ fontFamily: 'var(--font-handwritten)', fontSize: '1.4rem', color: 'var(--muted-brown)', marginBottom: '1.5rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1.5 }}
        >
          Made with love, smiles, and the best memories.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 4, duration: 1, type: 'spring' }}
          style={{ fontSize: '2.5rem', color: 'var(--dusty-rose)', marginTop: '1rem' }}
        >
          ❤️
        </motion.div>
      </motion.div>
    </div>
  );
}
