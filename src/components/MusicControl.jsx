import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, VolumeX } from 'lucide-react';

export default function MusicControl({ hasInteracted }) {
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio('/music/birthday.mp3');
    audio.loop = true;
    audio.volume = 0.4;

    audio.addEventListener('error', () => {
      setAudioError(true);
    });

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  useEffect(() => {
    if (audioRef.current && hasInteracted && playing) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setPlaying(false);
        });
      }
    } else if (audioRef.current && !playing) {
      audioRef.current.pause();
    }
  }, [playing, hasInteracted]);

  if (audioError) {
    return null;
  }

  const togglePlay = () => {
    if (hasInteracted) {
      setPlaying(!playing);
    }
  };

  const Icon = !hasInteracted ? VolumeX : playing ? Pause : Play;

  return (
    <div style={{
      position: 'fixed',
      bottom: '1rem',
      right: '1rem',
      zIndex: 100
    }}>
      <button
        onClick={togglePlay}
        disabled={!hasInteracted}
        aria-label={playing ? 'Pause music' : 'Play music'}
        title={!hasInteracted ? 'Interact with the page first' : 'Toggle Music'}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8px 12px',
          borderRadius: '50px',
          border: '1px solid var(--beige)',
          backgroundColor: 'var(--warm-white)',
          boxShadow: 'var(--shadow-soft)',
          cursor: hasInteracted ? 'pointer' : 'not-allowed',
          opacity: hasInteracted ? 0.7 : 0.4,
          transition: 'all 0.3s ease',
          outline: 'none'
        }}
        onMouseEnter={(e) => { if (hasInteracted) { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'scale(1.05)'; } }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = hasInteracted ? '0.7' : '0.4'; e.currentTarget.style.transform = 'scale(1)'; }}
      >
        <Icon size={18} color={playing ? '#C98282' : '#8B7068'} />
      </button>
    </div>
  );
}
