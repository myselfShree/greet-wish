import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

export default function EasterEgg() {
  const [revealed, setRevealed] = useState(false);

  return (
    <>
      <div
        onClick={() => setRevealed(true)}
        style={{
          position: 'fixed',
          bottom: '1rem',
          left: '1rem',
          zIndex: 40,
          cursor: 'pointer'
        }}
      >
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.7rem',
          color: 'var(--muted-brown)',
          opacity: 0.35,
          transition: 'opacity 0.3s ease'
        }}
          onMouseEnter={(e) => e.target.style.opacity = '1'}
          onMouseLeave={(e) => e.target.style.opacity = '0.35'}
        >
          {birthdayData.easterEgg.triggerText}
        </span>
      </div>

      <AnimatePresence>
        {revealed && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRevealed(false)}
              style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.3)',
                backdropFilter: 'blur(4px)',
                zIndex: 50
              }}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="paper-card"
              style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 51,
                padding: '2rem',
                maxWidth: '380px',
                width: '90%',
                textAlign: 'center',
                backgroundColor: 'var(--cream)',
                border: '2px solid var(--soft-gold)'
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-handwritten)', fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--muted-rose)' }}>
                {birthdayData.easterEgg.revealText}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', color: 'var(--warm-brown)', marginBottom: '1.5rem', fontSize: '0.9rem', lineHeight: 1.7 }}>
                {birthdayData.easterEgg.hiddenMessage}
              </p>
              <button
                className="btn"
                onClick={() => setRevealed(false)}
                style={{ fontSize: '0.85rem' }}
              >
                Close
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
