import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

export default function OpenWhenLetters({ onNext }) {
  const [openLetterId, setOpenLetterId] = useState(null);
  const [viewedLetters, setViewedLetters] = useState(new Set());

  const handleToggleLetter = (index) => {
    if (openLetterId === index) {
      setOpenLetterId(null);
    } else {
      setOpenLetterId(index);
      setViewedLetters((prev) => {
        const newSet = new Set(prev);
        newSet.add(index);
        return newSet;
      });
    }
  };

  const allViewed = viewedLetters.size === birthdayData.openWhen.length;

  return (
    <div className="scene-scroll" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem 1rem', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <motion.h2
          style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', marginBottom: '0.5rem', color: 'var(--warm-brown)' }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          For later...
        </motion.h2>
        <motion.p
          style={{ fontFamily: 'var(--font-handwritten)', fontSize: '1.3rem', color: 'var(--muted-brown)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Some letters for future you
        </motion.p>
      </div>

      <style>{`
        .envelope-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          max-width: 720px;
          width: 100%;
          margin: 0 auto;
          padding-bottom: 2rem;
        }
        @media (min-width: 600px) {
          .envelope-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>

      <div className="envelope-grid">
        {birthdayData.openWhen.map((letter, index) => {
          const isOpen = openLetterId === index;
          return (
            <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', minHeight: '200px' }}>
              <div
                onClick={() => handleToggleLetter(index)}
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '220px',
                  height: '140px',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease',
                  transform: isOpen ? 'none' : 'translateY(0)',
                  zIndex: isOpen ? 30 : 10
                }}
                onMouseEnter={(e) => { if (!isOpen) e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={(e) => { if (!isOpen) e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                {/* Envelope back */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'var(--soft-peach)',
                  borderRadius: '4px',
                  border: '1px solid var(--dusty-rose)',
                  boxShadow: 'var(--shadow-soft)'
                }} />

                {/* Envelope flap */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '50%',
                  backgroundColor: 'var(--soft-peach)',
                  clipPath: 'polygon(0 0, 50% 60%, 100% 0)',
                  borderBottom: '1px solid var(--dusty-rose)',
                  transition: 'transform 0.5s ease',
                  transformOrigin: 'top center',
                  transform: isOpen ? 'rotateX(180deg)' : 'rotateX(0deg)',
                  zIndex: isOpen ? 10 : 30
                }} />

                {/* Envelope front */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  top: '10%',
                  backgroundColor: 'var(--cream)',
                  border: '1px solid var(--dusty-rose)',
                  borderRadius: '0 0 4px 4px',
                  clipPath: 'polygon(0 40%, 50% 10%, 100% 40%, 100% 100%, 0 100%)',
                  zIndex: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none'
                }}>
                  <div style={{ textAlign: 'center', marginTop: '1.5rem', padding: '0 0.5rem', fontFamily: 'var(--font-handwritten)', color: 'var(--warm-brown)' }}>
                    <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '0.25rem' }}>{letter.emoji}</span>
                    <span style={{ fontSize: '0.8rem' }}>{letter.label}</span>
                  </div>
                </div>

                {/* Letter content */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ y: 0, opacity: 0 }}
                      animate={{ y: -130, opacity: 1 }}
                      exit={{ y: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="letter-paper"
                      style={{
                        position: 'absolute',
                        left: '-10px',
                        right: '-10px',
                        padding: '1rem',
                        zIndex: 40,
                        maxHeight: '180px',
                        overflowY: 'auto',
                        backgroundColor: 'white'
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <h4 style={{ fontFamily: 'var(--font-handwritten)', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--muted-rose)' }}>Dear {birthdayData.name},</h4>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--warm-brown)', whiteSpace: 'pre-line', lineHeight: 1.6, margin: 0 }}>
                        {letter.message}
                      </p>
                      <button
                        style={{
                          marginTop: '0.75rem',
                          fontSize: '0.75rem',
                          fontWeight: 'bold',
                          color: 'var(--muted-brown)',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          width: '100%',
                          textAlign: 'center'
                        }}
                        onClick={(e) => { e.stopPropagation(); handleToggleLetter(index); }}
                      >
                        Close
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {allViewed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: 'center', paddingBottom: '3rem' }}
          >
            <button className="btn btn-primary" onClick={onNext}>
              Continue →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
