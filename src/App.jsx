import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroScene from './components/IntroScene';
import ConversationScene from './components/ConversationScene';
import CakeSelection from './components/CakeSelection';
import CakeScene from './components/CakeScene';
import AgeAnimation from './components/AgeAnimation';
import CandleScene from './components/CandleScene';
import Countdown from './components/Countdown';
import BirthdayReveal from './components/BirthdayReveal';
import BirthdayNote from './components/BirthdayNote';
import MemoryScrapbook from './components/MemoryScrapbook';
import ThingsAboutYou from './components/ThingsAboutYou';
import BestieQuiz from './components/BestieQuiz';
import GiftSection from './components/GiftSection';
import OpenWhenLetters from './components/OpenWhenLetters';
import FinalMessage from './components/FinalMessage';
import FinalCelebration from './components/FinalCelebration';
import MusicControl from './components/MusicControl';
import EasterEgg from './components/EasterEgg';

const SCENES = [
  'intro',
  'conversation',
  'cake-selection',
  'cake-scene',
  'age-animation',
  'candle-scene',
  'countdown',
  'birthday-reveal',
  'birthday-note',
  'memories',
  'things-about-you',
  'quiz',
  'gifts',
  'open-when',
  'final-message',
  'celebration',
];

export default function App() {
  const [currentScene, setCurrentScene] = useState('intro');
  const [selectedCake, setSelectedCake] = useState(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const advanceScene = useCallback((nextScene) => {
    setCurrentScene(nextScene);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleFirstInteraction = useCallback(() => {
    if (!hasInteracted) setHasInteracted(true);
  }, [hasInteracted]);

  const renderScene = () => {
    switch (currentScene) {
      case 'intro':
        return (
          <IntroScene
            key="intro"
            onNext={() => {
              handleFirstInteraction();
              advanceScene('conversation');
            }}
          />
        );
      case 'conversation':
        return (
          <ConversationScene
            key="conversation"
            onNext={() => advanceScene('cake-selection')}
          />
        );
      case 'cake-selection':
        return (
          <CakeSelection
            key="cake-selection"
            onSelect={(cake) => {
              setSelectedCake(cake);
              advanceScene('cake-scene');
            }}
          />
        );
      case 'cake-scene':
        return (
          <CakeScene
            key="cake-scene"
            selectedCake={selectedCake}
            onNext={() => advanceScene('age-animation')}
          />
        );
      case 'age-animation':
        return (
          <AgeAnimation
            key="age-animation"
            selectedCake={selectedCake}
            onNext={() => advanceScene('candle-scene')}
          />
        );
      case 'candle-scene':
        return (
          <CandleScene
            key="candle-scene"
            onNext={() => advanceScene('countdown')}
          />
        );
      case 'countdown':
        return (
          <Countdown
            key="countdown"
            onNext={() => advanceScene('birthday-reveal')}
          />
        );
      case 'birthday-reveal':
        return (
          <BirthdayReveal
            key="birthday-reveal"
            onNext={() => advanceScene('birthday-note')}
          />
        );
      case 'birthday-note':
        return (
          <BirthdayNote
            key="birthday-note"
            onNext={() => advanceScene('memories')}
          />
        );
      case 'memories':
        return (
          <MemoryScrapbook
            key="memories"
            onNext={() => advanceScene('things-about-you')}
          />
        );
      case 'things-about-you':
        return (
          <ThingsAboutYou
            key="things-about-you"
            onNext={() => advanceScene('quiz')}
          />
        );
      case 'quiz':
        return (
          <BestieQuiz
            key="quiz"
            onNext={() => advanceScene('gifts')}
          />
        );
      case 'gifts':
        return (
          <GiftSection
            key="gifts"
            onNext={() => advanceScene('open-when')}
          />
        );
      case 'open-when':
        return (
          <OpenWhenLetters
            key="open-when"
            onNext={() => advanceScene('final-message')}
          />
        );
      case 'final-message':
        return (
          <FinalMessage
            key="final-message"
            onNext={() => advanceScene('celebration')}
          />
        );
      case 'celebration':
        return (
          <FinalCelebration key="celebration" />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {renderScene()}
      </AnimatePresence>

      <EasterEgg />

      <MusicControl hasInteracted={hasInteracted} />
    </>
  );
}
