import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

export default function CakeSelection({ onSelect }) {
  const { cakeQuestion, cakeSubtext, cakes } = birthdayData;
  const [selectedCakeId, setSelectedCakeId] = useState(null);
  const [phase, setPhase] = useState('selection'); // selection, response1, response2

  const handleSelect = (cake) => {
    if (selectedCakeId) return;
    setSelectedCakeId(cake.id);
    setPhase('response1');

    setTimeout(() => {
      setPhase('response2');
    }, 1500);

    setTimeout(() => {
      onSelect(cake);
    }, 3000);
  };

  const selectedCake = cakes.find(c => c.id === selectedCakeId);

  return (
    <div className="scene scene-scroll" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem' }}>
      
      <AnimatePresence mode="wait">
        {phase === 'selection' && (
          <motion.div 
            key="header"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{ textAlign: 'center', marginBottom: '2rem' }}
          >
            <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--warm-brown)', fontSize: '2.5rem', marginBottom: '0.5rem' }}>
              {cakeQuestion}
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-brown)', fontSize: '1.1rem' }}>
              {cakeSubtext}
            </p>
          </motion.div>
        )}

        {(phase === 'response1' || phase === 'response2') && (
          <motion.div 
            key="response"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: 'center', marginBottom: '2rem', height: '100px', display: 'flex', alignItems: 'center' }}
          >
            <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--warm-brown)', fontSize: '2rem' }}>
              {phase === 'response1' ? `Achaaan... ${selectedCake?.name} 😌` : "Thamba... cake ready karto."}
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
        gap: '1rem',
        width: '100%',
        maxWidth: '780px'
      }}>
        {cakes.map((cake) => (
          <AnimatePresence key={cake.id}>
            {(!selectedCakeId || selectedCakeId === cake.id) && (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  scale: selectedCakeId === cake.id ? 1.1 : 1,
                  transition: { duration: 0.3 }
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={!selectedCakeId ? { y: -5, boxShadow: '0 8px 16px rgba(0,0,0,0.1)' } : {}}
                onClick={() => handleSelect(cake)}
                className="paper-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '1.5rem',
                  cursor: selectedCakeId ? 'default' : 'pointer',
                  backgroundColor: 'var(--warm-white)',
                  borderRadius: '1rem'
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {cake.id === 'karela' ? (
                    <svg width="50" height="50" viewBox="0 0 100 100">
                      <path d="M20 50 Q40 20 80 50 Q60 80 20 50" fill="#7CB342" stroke="#558B2F" strokeWidth="3"/>
                      <circle cx="40" cy="45" r="3" fill="#558B2F" />
                      <circle cx="50" cy="55" r="4" fill="#558B2F" />
                      <circle cx="60" cy="45" r="3" fill="#558B2F" />
                    </svg>
                  ) : cake.emoji}
                </div>
                <span style={{ fontFamily: 'var(--font-body)', fontWeight: 'bold', color: 'var(--warm-brown)', textAlign: 'center' }}>
                  {cake.name}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>
    </div>
  );
}
