import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

export default function MemoryScrapbook({ onNext }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const delays = [1500, 1500, 1500, 2000, 2500, 2000, 2000, 2500, 2000];
    if (step < 9) {
      const timer = setTimeout(() => {
        setStep(prev => prev + 1);
      }, delays[step] || 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const rotations = [-3, 2, -1.5, 2.5, -2, 1.5];

  const fadeIn = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  return (
    <div className="scene" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem 1rem' }}>
      <AnimatePresence mode="wait">

        {/* Step 0-2: Intro text */}
        {step >= 0 && step < 3 && (
          <motion.div
            key="intro"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', textAlign: 'center' }}
          >
            <motion.p
              {...fadeIn}
              animate={{ opacity: step >= 0 ? 1 : 0, y: 0 }}
              style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', color: 'var(--warm-brown)' }}
            >
              But wait...
            </motion.p>
            {step >= 1 && (
              <motion.p
                {...fadeIn}
                style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', color: 'var(--warm-brown)' }}
              >
                Birthday message ekta enough nahi aahe.
              </motion.p>
            )}
            {step >= 2 && (
              <motion.p
                {...fadeIn}
                style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', color: 'var(--warm-brown)' }}
              >
                Let's go through some memories...
              </motion.p>
            )}
          </motion.div>
        )}

        {/* Step 3: Show "Our Gallery" heading */}
        {step === 3 && (
          <motion.div
            key="gallery-heading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ textAlign: 'center' }}
          >
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', color: 'var(--warm-brown)', marginBottom: '0.5rem' }}>
              Our Gallery
            </h2>
            <p style={{ fontFamily: 'var(--font-handwritten)', fontSize: '1.3rem', color: 'var(--muted-brown)' }}>
              Photos together ✨
            </p>
          </motion.div>
        )}

        {/* Step 4: Empty polaroids appear */}
        {step >= 4 && step < 7 && (
          <motion.div
            key="empty-gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '550px' }}
          >
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: 'var(--warm-brown)', marginBottom: '2rem' }}>
              Our Gallery
            </h2>

            {/* Grid of empty polaroids */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1rem',
              width: '100%',
              maxWidth: '450px',
              marginBottom: '2rem'
            }}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                  animate={{ opacity: 1, scale: 1, rotate: rotations[i] }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  style={{
                    backgroundColor: '#fff',
                    padding: '6px 6px 22px 6px',
                    boxShadow: '0 3px 10px rgba(93, 69, 64, 0.1)',
                  }}
                >
                  <div style={{
                    width: '100%',
                    aspectRatio: '1',
                    backgroundColor: 'var(--cream)',
                    border: '1px dashed var(--beige)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '2px'
                  }}>
                    <span style={{ fontSize: '1.5rem', opacity: 0.3 }}>📷</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Step 5: The empty realization */}
            {step >= 5 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.4rem',
                  color: 'var(--warm-brown)',
                  textAlign: 'center',
                  marginTop: '0.5rem'
                }}
              >
                ...it's empty.
              </motion.p>
            )}

            {/* Step 6: The emotional reason */}
            {step >= 6 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                style={{ textAlign: 'center', marginTop: '1.5rem' }}
              >
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.1rem',
                  color: 'var(--muted-brown)',
                  lineHeight: 1.8
                }}>
                  We don't have photos together.
                </p>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.1rem',
                  color: 'var(--muted-brown)',
                  lineHeight: 1.8,
                  marginTop: '0.3rem'
                }}>
                  We've never even met.
                </p>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Step 7: But... */}
        {step === 7 && (
          <motion.div
            key="but"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ textAlign: 'center' }}
          >
            <p style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.8rem',
              color: 'var(--warm-brown)',
            }}>
              But...
            </p>
          </motion.div>
        )}

        {/* Step 8: The emotional turn */}
        {step === 8 && (
          <motion.div
            key="emotional"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            style={{ textAlign: 'center', maxWidth: '500px' }}
          >
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.15rem',
              color: 'var(--warm-brown)',
              lineHeight: 2,
            }}>
              We don't need a gallery full of photos to prove that this friendship is real.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              style={{
                fontFamily: 'var(--font-handwritten)',
                fontSize: '1.6rem',
                color: 'var(--dusty-rose)',
                marginTop: '1.5rem',
              }}
            >
              Reels, snaps, late night chats, and inside jokes are our photos. ❤️
            </motion.p>
          </motion.div>
        )}

        {/* Step 9: Promise + continue */}
        {step >= 9 && (
          <motion.div
            key="promise"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            style={{ textAlign: 'center', maxWidth: '500px' }}
          >
            <p style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.4rem',
              color: 'var(--warm-brown)',
              lineHeight: 1.8,
              marginBottom: '0.5rem'
            }}>
              One day, this gallery will be full.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              style={{
                fontFamily: 'var(--font-handwritten)',
                fontSize: '1.5rem',
                color: 'var(--muted-brown)',
                marginBottom: '2.5rem'
              }}
            >
              One day, we'll meet. And it's going to be worth the wait. ✨
            </motion.p>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 0.8 }}
              className="btn btn-primary"
              onClick={onNext}
            >
              Continue →
            </motion.button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
