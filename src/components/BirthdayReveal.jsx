import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

export default function BirthdayReveal({ onNext }) {
  const [showContinue, setShowContinue] = useState(false);
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    const colors = ['var(--cream)', 'var(--soft-peach)', 'var(--dusty-rose)', 'var(--soft-gold)', 'var(--warm-brown)'];
    const shapes = ['50%', '0%'];
    const newConfetti = Array.from({ length: 45 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: `${6 + Math.random() * 6}px`,
      duration: `${3 + Math.random() * 3}s`,
      delay: `${Math.random() * 2}s`,
      shape: shapes[Math.floor(Math.random() * shapes.length)]
    }));
    setConfetti(newConfetti);

    const timer = setTimeout(() => {
      setShowContinue(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="scene" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', overflow: 'hidden', position: 'relative', backgroundColor: 'var(--warm-white)', width: '100%' }}>
      {confetti.map(c => (
        <div
          key={c.id}
          style={{
            position: 'absolute',
            top: '-20px',
            left: c.left,
            width: c.size,
            height: c.size,
            backgroundColor: c.color,
            borderRadius: c.shape,
            animation: `confettiFall ${c.duration} linear ${c.delay} infinite`
          }}
        />
      ))}

      <motion.h1
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: 'spring' }}
        style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', color: 'var(--warm-brown)', margin: 0, textAlign: 'center' }}
      >
        HAPPY
      </motion.h1>
      <motion.h1
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5, type: 'spring' }}
        style={{ fontFamily: 'var(--font-heading)', fontSize: '4rem', color: 'var(--dusty-rose)', margin: 0, textAlign: 'center' }}
      >
        BIRTHDAY
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        style={{ fontFamily: 'var(--font-handwritten)', fontSize: '2rem', color: 'var(--muted-brown)', marginTop: '1rem', textAlign: 'center' }}
      >
        Happy Birthday ❤️
      </motion.p>

      {showContinue && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={onNext}
          className="btn"
          style={{ marginTop: '3rem', fontSize: '1rem', padding: '0.5rem 1rem', position: 'relative', zIndex: 10 }}
        >
          Continue
        </motion.button>
      )}
    </div>
  );
}
