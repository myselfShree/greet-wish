import React from 'react';
import { motion } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

export default function IntroScene({ onNext }) {
  const { intro } = birthdayData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="scene scene-scroll" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '1rem' }}>
      <motion.div 
        className="paper-card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ position: 'relative', textAlign: 'center', padding: '3rem 2rem', maxWidth: '500px', width: '100%' }}
      >
        <span style={{ position: 'absolute', top: '20px', left: '20px', color: 'var(--soft-gold)', fontSize: '1.5rem', transform: 'rotate(-15deg)' }}>✦</span>
        <span style={{ position: 'absolute', top: '40px', right: '30px', color: 'var(--soft-gold)', fontSize: '1.2rem', transform: 'rotate(10deg)' }}>✧</span>
        <span style={{ position: 'absolute', bottom: '30px', left: '40px', color: 'var(--soft-gold)', fontSize: '1rem', transform: 'rotate(5deg)' }}>✦</span>
        <span style={{ position: 'absolute', bottom: '20px', right: '20px', color: 'var(--soft-gold)', fontSize: '1.5rem', transform: 'rotate(-5deg)' }}>✧</span>

        <motion.p variants={itemVariants} style={{ fontFamily: 'var(--font-handwritten)', fontSize: '1.5rem', color: 'var(--muted-brown)', marginBottom: '0.5rem' }}>
          {intro.subtitle}
        </motion.p>
        
        <motion.h1 variants={itemVariants} style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', color: 'var(--warm-brown)', marginBottom: '1.5rem' }}>
          {intro.greeting}
        </motion.h1>
        
        <motion.p variants={itemVariants} style={{ fontFamily: 'var(--font-body)', fontSize: '1.2rem', color: 'var(--muted-brown)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
          {intro.message}
        </motion.p>
        
        <motion.button 
          variants={itemVariants}
          className="btn btn-primary"
          onClick={onNext}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', padding: '0.8rem 2rem' }}
        >
          {intro.buttonText}
        </motion.button>
      </motion.div>
    </div>
  );
}
