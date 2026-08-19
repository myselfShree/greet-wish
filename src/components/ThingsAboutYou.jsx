import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

const FlipCard = ({ item }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      style={{ perspective: '1000px', cursor: 'pointer', height: '200px' }}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          transformStyle: 'preserve-3d',
        }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 200, damping: 20 }}
      >
        {/* Front */}
        <div 
          className="paper-card"
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '1rem',
            textAlign: 'center',
            boxSizing: 'border-box'
          }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{item.icon}</div>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--warm-brown)' }}>{item.category}</h3>
        </div>

        {/* Back */}
        <div 
          className="paper-card"
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '1rem',
            textAlign: 'center',
            backgroundColor: 'var(--warm-white)',
            boxSizing: 'border-box'
          }}
        >
          <p style={{ fontWeight: 'bold', margin: '0 0 0.5rem 0', fontSize: '1.1rem', color: 'var(--warm-brown)' }}>{item.answer}</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--muted-brown)', margin: 0 }}>{item.reason}</p>
        </div>
      </motion.div>
    </div>
  );
};

export default function ThingsAboutYou({ onNext }) {
  return (
    <div className="scene-scroll" style={{ padding: '3rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh' }}>
      <style>{`
        .things-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          width: 100%;
          max-width: 780px;
          margin-bottom: 3rem;
        }
        @media (min-width: 600px) {
          .things-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>

      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ 
          fontFamily: 'var(--font-heading)', 
          textAlign: 'center', 
          marginBottom: '3rem',
          maxWidth: '600px',
          color: 'var(--warm-brown)',
          fontSize: '2rem'
        }}
      >
        Some random things that remind me of you...
      </motion.h2>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="things-grid"
      >
        {birthdayData.thingsAboutYou.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <FlipCard item={item} />
          </motion.div>
        ))}
      </motion.div>

      <motion.button 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="btn btn-primary" 
        onClick={onNext}
      >
        Continue →
      </motion.button>
    </div>
  );
}
