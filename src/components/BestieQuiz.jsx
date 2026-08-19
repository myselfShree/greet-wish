import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayData } from '../data/birthdayData';

export default function BestieQuiz({ onNext }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const quiz = birthdayData.quiz;

  const handleOptionClick = (index) => {
    if (selectedOption !== null) return;

    setSelectedOption(index);
    const isCorrect = index === quiz[currentQuestion].correctIndex;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    const timer = setTimeout(() => {
      if (currentQuestion < quiz.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedOption(null);
      } else {
        setIsFinished(true);
      }
    }, 2000);

    return () => clearTimeout(timer);
  };

  const getCommentary = () => {
    if (score === quiz.length) return "Best friend status: CONFIRMED ✅";
    if (score >= quiz.length - 2) return "Pretty good... but room for improvement 😂";
    return "Do you even know me? 😂😭";
  };

  return (
    <div className="scene" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem', minHeight: '100vh' }}>
      {!isFinished && (
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontFamily: 'var(--font-handwritten)', fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem', color: 'var(--warm-brown)' }}
        >
          Okay madam, let's see how well you know us.
        </motion.h2>
      )}

      <div style={{ width: '100%', maxWidth: '600px' }}>
        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              style={{ width: '100%' }}
            >
              <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--muted-brown)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>
                  Question {currentQuestion + 1} of {quiz.length}
                </span>
                <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '1.4rem', marginTop: '1rem', color: 'var(--warm-brown)' }}>
                  {quiz[currentQuestion].question}
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {quiz[currentQuestion].options.map((option, index) => {
                  const isSelected = selectedOption === index;
                  const isCorrectIndex = index === quiz[currentQuestion].correctIndex;
                  const hasAnswered = selectedOption !== null;
                  
                  let bgColor = 'var(--warm-white)';
                  let borderColor = 'var(--beige)';
                  
                  if (hasAnswered) {
                    if (isCorrectIndex) {
                      bgColor = '#A8C5A0'; // Soft sage for correct
                      borderColor = '#86a87c';
                    } else if (isSelected && !isCorrectIndex) {
                      bgColor = 'var(--soft-peach)'; // Soft red-ish for wrong
                      borderColor = 'var(--dusty-rose)';
                    }
                  }

                  return (
                    <motion.button
                      key={index}
                      onClick={() => handleOptionClick(index)}
                      whileHover={!hasAnswered ? { scale: 1.02 } : {}}
                      whileTap={!hasAnswered ? { scale: 0.98 } : {}}
                      style={{
                        padding: '1rem 1.5rem',
                        borderRadius: '12px',
                        border: `1px solid ${borderColor}`,
                        backgroundColor: bgColor,
                        fontSize: '1.1rem',
                        fontFamily: 'var(--font-body)',
                        color: 'var(--warm-brown)',
                        cursor: hasAnswered ? 'default' : 'pointer',
                        transition: 'all 0.3s ease',
                        textAlign: 'left',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                      }}
                    >
                      {option}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {selectedOption !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{ 
                      marginTop: '2rem', 
                      textAlign: 'center',
                      padding: '1rem',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(255, 255, 255, 0.6)',
                      fontStyle: 'italic',
                      color: 'var(--warm-brown)'
                    }}
                  >
                    {selectedOption === quiz[currentQuestion].correctIndex 
                      ? quiz[currentQuestion].responses.correct 
                      : quiz[currentQuestion].responses.wrong}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: 'center' }}
            >
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--warm-brown)' }}>
                Quiz Complete!
              </h2>
              <div style={{ fontSize: '5rem', fontFamily: 'var(--font-handwritten)', color: 'var(--dusty-rose)', marginBottom: '1rem' }}>
                {score}/{quiz.length}
              </div>
              <p style={{ fontSize: '1.3rem', marginBottom: '3rem', fontFamily: 'var(--font-body)', color: 'var(--muted-brown)' }}>
                {getCommentary()}
              </p>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary" 
                onClick={onNext}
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
