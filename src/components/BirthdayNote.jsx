import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

export default function BirthdayNote({ onNext }) {
  const [step, setStep] = useState(0); // 0: intro text, 1: read button, 2: letter

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => {
        setStep(1);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="scene scene-scroll" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem' }}>
      <AnimatePresence mode="wait">
        {step < 2 && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.2rem', color: 'var(--warm-brown)', marginBottom: '2rem', textAlign: 'center' }}>
              Okay... now the actual message.
            </p>
            {step === 1 && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setStep(2)}
                className="btn btn-primary"
              >
                Read it
              </motion.button>
            )}
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '580px' }}
          >
            <div className="paper-card letter-paper" style={{ width: '100%', padding: '2.5rem', backgroundColor: 'var(--warm-white)', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', textAlign: 'left' }}>
              <h2 style={{ fontFamily: 'var(--font-handwritten)', fontSize: '1.8rem', color: 'var(--warm-brown)', marginBottom: '1.5rem' }}>
                Dear {birthdayData.name || "Birthday Girl"},
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'var(--muted-brown)', whiteSpace: 'pre-line', lineHeight: '1.6' }}>
                {birthdayData.birthdayMessage || "Wishing you the happiest of birthdays!"}
              </p>
              <hr style={{ border: 'none', borderTop: '1px solid var(--soft-peach)', margin: '2rem 0 1rem 0' }} />
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              onClick={onNext}
              className="btn btn-primary"
              style={{ marginTop: '2rem' }}
            >
              Continue →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
