import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

export default function GiftSection({ onNext }) {
  const [openedGifts, setOpenedGifts] = useState(new Set());

  const handleOpenGift = (id) => {
    setOpenedGifts((prev) => {
      const newSet = new Set(prev);
      newSet.add(id);
      return newSet;
    });
  };

  const allOpened = openedGifts.size === birthdayData.gifts.length;

  return (
    <div className="scene-scroll" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem 1rem', minHeight: '100vh' }}>
      <motion.h2
        style={{ fontFamily: 'var(--font-heading)', textAlign: 'center', fontSize: '2.2rem', marginBottom: '3rem', color: 'var(--warm-brown)' }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        I brought you some gifts 🎁
      </motion.h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '2rem 3rem',
        maxWidth: '420px',
        width: '100%',
        margin: '0 auto'
      }}>
        {birthdayData.gifts.map((gift) => (
          <div key={gift.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <motion.div
              style={{
                width: '130px',
                height: '130px',
                position: 'relative',
                cursor: openedGifts.has(gift.id) ? 'default' : 'pointer'
              }}
              onClick={() => handleOpenGift(gift.id)}
              whileTap={!openedGifts.has(gift.id) ? { scale: 0.95 } : {}}
              animate={openedGifts.has(gift.id) ? {
                x: [0, -5, 5, -5, 5, 0],
                transition: { duration: 0.5 }
              } : {}}
            >
              {/* Gift body */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                width: '100%',
                height: '80%',
                backgroundColor: gift.color,
                borderRadius: '0 0 8px 8px',
                boxShadow: 'var(--shadow-card)',
                overflow: 'hidden',
                zIndex: 1
              }}>
                {/* Vertical ribbon */}
                <div style={{
                  position: 'absolute',
                  width: '14px',
                  height: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: gift.ribbonColor
                }} />
                {/* Horizontal ribbon */}
                <div style={{
                  position: 'absolute',
                  height: '14px',
                  width: '100%',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: gift.ribbonColor
                }} />
              </div>

              {/* Gift lid */}
              <motion.div
                style={{
                  position: 'absolute',
                  top: '10%',
                  left: '-5%',
                  width: '110%',
                  height: '22%',
                  backgroundColor: gift.ribbonColor,
                  borderRadius: '6px 6px 0 0',
                  boxShadow: 'var(--shadow-soft)',
                  zIndex: 2,
                  transformOrigin: 'bottom left'
                }}
                animate={openedGifts.has(gift.id) ? {
                  rotate: -25,
                  y: -30,
                  x: -10,
                  opacity: 0.7
                } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {/* Bow */}
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  zIndex: 3
                }}>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: `2px solid ${gift.color}`, backgroundColor: gift.ribbonColor }} />
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: `2px solid ${gift.color}`, backgroundColor: gift.ribbonColor, marginLeft: '-4px' }} />
                </div>
              </motion.div>
            </motion.div>

            {/* Gift content */}
            <AnimatePresence>
              {openedGifts.has(gift.id) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="paper-card"
                  style={{ marginTop: '1.5rem', padding: '0.8rem', textAlign: 'center', width: '100%', maxWidth: '160px' }}
                >
                  <h3 style={{ fontFamily: 'var(--font-handwritten)', fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.25rem', color: gift.ribbonColor }}>{gift.title}</h3>
                  <p style={{ fontSize: '0.75rem', fontFamily: 'var(--font-body)', color: 'var(--muted-brown)', margin: 0, lineHeight: 1.5 }}>{gift.content}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {allOpened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            style={{ marginTop: '3rem', textAlign: 'center', paddingBottom: '2rem' }}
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
