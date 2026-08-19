import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

export default function ConversationScene({ onNext }) {
  const { conversation } = birthdayData;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (currentIndex >= conversation.length) {
      const timer = setTimeout(() => {
        onNext();
      }, 1000);
      return () => clearTimeout(timer);
    }

    setIsTyping(true);
    const typingTimer = setTimeout(() => {
      setIsTyping(false);
    }, 1000);

    const messageTimer = setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
    }, 2500);

    return () => {
      clearTimeout(typingTimer);
      clearTimeout(messageTimer);
    };
  }, [currentIndex, conversation.length, onNext]);

  return (
    <div className="scene scene-scroll" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <AnimatePresence>
          {conversation.slice(0, currentIndex).map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`bubble ${msg.fromHer ? 'bubble-her' : 'bubble-me'}`}
              style={{
                alignSelf: msg.fromHer ? 'flex-end' : 'flex-start',
                padding: '0.8rem 1.2rem',
                borderRadius: '1rem',
                maxWidth: '80%',
                fontFamily: 'var(--font-body)',
                fontSize: '1.1rem',
                backgroundColor: msg.fromHer ? 'var(--dusty-rose)' : 'var(--soft-peach)',
                color: msg.fromHer ? 'white' : 'var(--warm-brown)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
              }}
            >
              {msg.text}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isTyping && currentIndex < conversation.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`typing-indicator ${conversation[currentIndex].fromHer ? 'bubble-her' : 'bubble-me'}`}
            style={{
              alignSelf: conversation[currentIndex].fromHer ? 'flex-end' : 'flex-start',
              padding: '0.8rem 1.2rem',
              borderRadius: '1rem',
              backgroundColor: conversation[currentIndex].fromHer ? 'var(--dusty-rose)' : 'var(--soft-peach)',
              display: 'flex',
              gap: '0.3rem',
              width: 'fit-content'
            }}
          >
            {[0, 1, 2].map((dot) => (
              <motion.div
                key={dot}
                className="typing-dot"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: dot * 0.2 }}
                style={{
                  width: '6px',
                  height: '6px',
                  backgroundColor: conversation[currentIndex].fromHer ? 'white' : 'var(--warm-brown)',
                  borderRadius: '50%'
                }}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
