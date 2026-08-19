import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

export default function FinalMessage({ onNext }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [];
    if (step === 0) timers.push(setTimeout(() => setStep(1), 2000));
    if (step === 1) timers.push(setTimeout(() => setStep(2), 3000));
    if (step === 2) timers.push(setTimeout(() => setStep(3), 3000));

    return () => timers.forEach(clearTimeout);
  }, [step]);

  const fadeProps = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 1.5, ease: 'easeInOut' }
  };

  return (
    <div className="scene" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem 1.5rem' }}>
      <div style={{ textAlign: 'center', width: '100%', maxWidth: '600px' }}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.h2 key="step1" {...fadeProps} style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', color: 'var(--warm-brown)' }}>
              Okay...
            </motion.h2>
          )}
          {step === 2 && (
            <motion.h2 key="step2" {...fadeProps} style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', color: 'var(--warm-brown)' }}>
              One last thing.
            </motion.h2>
          )}
          {step >= 3 && (
            <motion.div key="step3" {...fadeProps}>
              <div className="letter-paper" style={{ padding: '2rem', textAlign: 'left', margin: '0 auto 2rem', maxWidth: '550px' }}>
                <p style={{ fontFamily: 'var(--font-body)', color: 'var(--warm-brown)', whiteSpace: 'pre-line', lineHeight: 1.8, fontSize: '0.95rem' }}>
                  {birthdayData.finalMessage}
                </p>
              </div>
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1.5 }}
                style={{ fontFamily: 'var(--font-handwritten)', fontSize: '3rem', color: 'var(--dusty-rose)', marginBottom: '2rem' }}
              >
                Happy Birthday, {birthdayData.name} ❤️
              </motion.h1>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4, duration: 1 }}
                className="btn"
                onClick={onNext}
                style={{ fontSize: '0.85rem', color: 'var(--muted-brown)', textTransform: 'uppercase', letterSpacing: '2px' }}
              >
                Continue →
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
