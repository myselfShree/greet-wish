import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function AgeAnimation({ selectedCake, onNext }) {
  const [phase, setPhase] = useState('enter'); // enter, wait, morph, complete

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('wait'), 1500); // Wait for numbers to enter
    const t2 = setTimeout(() => setPhase('morph'), 3500); // 2s pause, then start morph
    const t3 = setTimeout(() => {
      setPhase('complete');
      onNext();
    }, 5000); // Morph takes 1.5s

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onNext]);

  const cakeColors = {
    chocolate: { base: '#5D3A1A', mid: '#7B4F2C', top: '#3E2316' },
    vanilla: { base: '#FFF5E1', mid: '#F5E6D0', top: '#E8D5B7' },
    strawberry: { base: '#FFB5B5', mid: '#FF8A8A', top: '#E06060' },
    butterscotch: { base: '#D4A843', mid: '#C6953B', top: '#A67C32' },
    cheesecake: { base: '#FFF8DC', mid: '#FFEAA7', top: '#DFC57B' },
    karela: { base: '#7CB342', mid: '#558B2F', top: '#33691E' }
  };

  const colors = cakeColors[selectedCake?.id] || cakeColors.vanilla;

  return (
    <div className="scene" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      
      <div style={{ position: 'relative', width: '200px', height: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end' }}>
        
        {/* Numbers/Candles Animation Area */}
        <div style={{ position: 'absolute', top: 0, width: '100%', height: '120px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
          
          <motion.div
            initial={{ x: -100, opacity: 0, scale: 1, y: 0 }}
            animate={
              phase === 'enter' || phase === 'wait' ? 
                { x: 0, opacity: 1, scale: 1, y: 0 } : 
                { x: -15, y: 70, scale: 1, width: '8px', height: '40px', backgroundColor: '#FFF', borderRadius: '4px', opacity: 1, color: 'transparent' }
            }
            transition={{ duration: phase === 'morph' ? 1.5 : 1, type: phase === 'morph' ? 'tween' : 'spring' }}
            style={{ 
              fontFamily: 'var(--font-heading)', 
              fontSize: '6rem', 
              color: 'var(--soft-gold)', 
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1
            }}
          >
            2
          </motion.div>

          <motion.div
            initial={{ x: 100, opacity: 0, scale: 1, y: 0 }}
            animate={
              phase === 'enter' || phase === 'wait' ? 
                { x: 0, opacity: 1, scale: 1, y: 0 } : 
                { x: 15, y: 70, scale: 1, width: '8px', height: '40px', backgroundColor: '#FFF', borderRadius: '4px', opacity: 1, color: 'transparent' }
            }
            transition={{ duration: phase === 'morph' ? 1.5 : 1, type: phase === 'morph' ? 'tween' : 'spring' }}
            style={{ 
              fontFamily: 'var(--font-heading)', 
              fontSize: '6rem', 
              color: 'var(--soft-gold)', 
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1
            }}
          >
            1
          </motion.div>

        </div>

        {/* Small Cake */}
        <div style={{ width: '160px', height: '144px', position: 'relative' }}>
          {/* Base Layer */}
          <div style={{
            position: 'absolute', bottom: 0, width: '160px', height: '56px',
            backgroundColor: colors.base, borderRadius: '8px 8px 16px 16px',
            boxShadow: 'inset -8px -8px 16px rgba(0,0,0,0.1)'
          }} />
          
          {/* Middle Layer */}
          <div style={{
            position: 'absolute', bottom: '56px', left: '8px', width: '144px', height: '48px',
            backgroundColor: colors.mid, borderRadius: '8px',
            boxShadow: 'inset -8px -8px 16px rgba(0,0,0,0.1)'
          }} />

          {/* Top Frosting */}
          <div style={{
            position: 'absolute', bottom: '88px', left: '4px', width: '152px', height: '40px',
            backgroundColor: colors.top, borderRadius: '20px 20px 8px 8px'
          }}>
            {[8, 32, 64, 96, 128].map((left, i) => (
              <div key={i} style={{
                position: 'absolute', top: '16px', left: `${left}px`,
                width: '16px', height: `${16 + (i%3)*12}px`,
                backgroundColor: colors.top, borderRadius: '8px'
              }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
