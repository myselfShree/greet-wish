import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CandleScene({ onNext }) {
  const [textIndex, setTextIndex] = useState(0);
  const texts = ["Okay...", "Now make a wish.", "Ready?", "Blow the candles 💨"];
  const [flamesLit, setFlamesLit] = useState(true);
  const [micGranted, setMicGranted] = useState(false);
  const [micDenied, setMicDenied] = useState(false);
  const [blowing, setBlowing] = useState(false);

  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const streamRef = useRef(null);
  const requestRef = useRef(null);

  useEffect(() => {
    let timeoutId;
    if (textIndex < texts.length - 1) {
      timeoutId = setTimeout(() => {
        setTextIndex(prev => prev + 1);
      }, 1500);
    } else {
      // Last text, request mic
      requestMic();
    }
    return () => clearTimeout(timeoutId);
  }, [textIndex]);

  const requestMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      setMicGranted(true);
      
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      audioContextRef.current = audioCtx;
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      
      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);
      
      checkAudioLevel();
    } catch (err) {
      console.error("Mic access denied", err);
      setMicDenied(true);
    }
  };

  const checkAudioLevel = () => {
    if (!analyserRef.current) return;
    
    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyserRef.current.getByteFrequencyData(dataArray);
    
    let sum = 0;
    for (let i = 0; i < bufferLength; i++) {
      sum += dataArray[i];
    }
    const average = sum / bufferLength;
    
    if (average > 70) {
      triggerBlow();
    } else {
      requestRef.current = requestAnimationFrame(checkAudioLevel);
    }
  };

  const triggerBlow = () => {
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    setBlowing(true);
    setTimeout(() => {
      setFlamesLit(false);
      setTimeout(() => {
        onNext();
      }, 1500);
    }, 500);
  };

  useEffect(() => {
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, []);

  return (
    <div className="scene scene-scroll" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <AnimatePresence mode="wait">
        <motion.p
          key={textIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
          style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--warm-brown)', marginBottom: '3rem', textAlign: 'center' }}
        >
          {texts[textIndex]}
        </motion.p>
      </AnimatePresence>

      <div style={{ position: 'relative', width: '250px', height: '120px', backgroundColor: 'var(--dusty-rose)', borderRadius: '15px 15px 0 0', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', paddingBottom: '1rem', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
        {/* Candle 1 */}
        <div className="candle" style={{ position: 'absolute', left: '70px', bottom: '120px' }}>
          <div className="candle-wick"></div>
          {flamesLit && (
            <motion.div 
              className="candle-flame"
              animate={blowing ? { rotate: 45, x: 20, scale: 0, opacity: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <div className="candle-glow"></div>
            </motion.div>
          )}
          {!flamesLit && (
            <div style={{ position: 'absolute', top: '-20px', left: '-5px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: '8px', height: '8px', backgroundColor: 'gray', borderRadius: '50%', animation: 'smokeRise 1.5s ease-out forwards', opacity: 0.6 }}></div>
              <div style={{ width: '6px', height: '6px', backgroundColor: 'gray', borderRadius: '50%', animation: 'smokeRise 1.5s ease-out forwards 0.2s', opacity: 0.4 }}></div>
            </div>
          )}
        </div>

        {/* Candle 2 */}
        <div className="candle" style={{ position: 'absolute', right: '70px', bottom: '120px' }}>
          <div className="candle-wick"></div>
          {flamesLit && (
             <motion.div 
             className="candle-flame"
             animate={blowing ? { rotate: 45, x: 20, scale: 0, opacity: 0 } : {}}
             transition={{ duration: 0.5 }}
           >
             <div className="candle-glow"></div>
           </motion.div>
          )}
           {!flamesLit && (
            <div style={{ position: 'absolute', top: '-20px', left: '-5px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: '8px', height: '8px', backgroundColor: 'gray', borderRadius: '50%', animation: 'smokeRise 1.5s ease-out forwards', opacity: 0.6 }}></div>
              <div style={{ width: '6px', height: '6px', backgroundColor: 'gray', borderRadius: '50%', animation: 'smokeRise 1.5s ease-out forwards 0.2s', opacity: 0.4 }}></div>
            </div>
          )}
        </div>
      </div>

      {micDenied && (
        <button className="btn btn-primary" onClick={triggerBlow} style={{ marginTop: '3rem' }}>
          Okay okay, manually blow kar 😂
        </button>
      )}
    </div>
  );
}
