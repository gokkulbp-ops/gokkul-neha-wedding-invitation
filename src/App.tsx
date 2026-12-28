import { useEffect, useRef, useState } from 'react';
import { Disc3, Flower2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import { EnvelopeCover } from './components/EnvelopeCover';
import { PetalCanvas } from './components/PetalCanvas';
import { HeroSection } from './components/HeroSection';
import { EventsSection } from './components/EventsSection';
import { FamilySection } from './components/FamilySection';
import { GoldDivider } from './components/RoyalOrnaments';
import { COPY, type Language } from './data/translations';

const MUSIC_TRACKS: Record<Language, string> = {
  en: `${import.meta.env.BASE_URL}audio/english.mp3`,
  hi: `${import.meta.env.BASE_URL}audio/hindi.mp3`,
  ta: `${import.meta.env.BASE_URL}audio/tamil.mp3`,
  te: `${import.meta.env.BASE_URL}audio/telugu.mp3`,
};

export function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isDateRevealed, setIsDateRevealed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const isPlayingRef = useRef(false);
  const [language, setLanguage] = useState<Language>(() => {
    const saved = window.localStorage.getItem('wedding-language');
    return saved === 'hi' || saved === 'ta' || saved === 'te' ? saved : 'en';
  });
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const copy = COPY[language];

  const updatePlayingState = (playing: boolean) => {
    isPlayingRef.current = playing;
    setIsPlaying(playing);
  };

  useEffect(() => {
    window.localStorage.setItem('wedding-language', language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();
    if (isPlayingRef.current) {
      audio
        .play()
        .then(() => updatePlayingState(true))
        .catch(() => updatePlayingState(false));
    }
  }, [language]);

  // Lock background scroll while cover is closed so main page always opens at the very top
  useEffect(() => {
    if (!isOpened) {
      window.scrollTo(0, 0);
      document.body.style.overflow = 'hidden';
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  const handleOpenInvitation = () => {
    window.scrollTo(0, 0);
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => updatePlayingState(true))
        .catch(() => updatePlayingState(false));
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      updatePlayingState(false);
    } else {
      audioRef.current
        .play()
        .then(() => updatePlayingState(true))
        .catch(() => updatePlayingState(false));
    }
  };

  const languageLabels: Record<Language, string> = {
    en: 'English',
    hi: 'हिंदी',
    ta: 'தமிழ்',
    te: 'తెలుగు',
  };
  const languageShortLabels: Record<Language, string> = {
    en: 'EN',
    hi: 'हि',
    ta: 'த',
    te: 'తె',
  };

  return (
    <div lang={language} className="relative min-h-screen overflow-x-hidden">
      <audio ref={audioRef} src={MUSIC_TRACKS[language]} loop preload="none" />

      <div
        role="group"
        aria-label={copy.app.language}
        className="fixed top-4 right-4 z-[60] flex w-14 flex-col items-center gap-1.5 rounded-[2rem] border border-[#C59B27]/75 bg-[#FDF8F2]/95 px-1.5 py-3 shadow-[0_8px_24px_rgba(94,17,40,0.18)] backdrop-blur-sm"
      >
        <Flower2 className="pointer-events-none absolute -top-2 -left-2 h-4 w-4 rotate-[-18deg] text-[#B84869]" aria-hidden="true" />
        <Flower2 className="pointer-events-none absolute -right-2 -bottom-2 h-4 w-4 rotate-[18deg] text-[#C59B27]" aria-hidden="true" />
        {(['en', 'hi', 'ta', 'te'] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-label={languageLabels[option]}
            title={languageLabels[option]}
            aria-pressed={language === option}
            onClick={() => setLanguage(option)}
            className={`relative flex h-9 w-9 items-center justify-center rounded-full font-cinzel text-[10px] font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2926] ${
              language === option
                ? 'bg-[#7B2926] text-[#FFFDF7] shadow-[0_3px_8px_rgba(123,41,38,0.3)]'
                : 'text-[#693B2D] hover:bg-[#7B2926]/10'
            }`}
          >
            <span>{languageShortLabels[option]}</span>
            {language === option && (
              <motion.span
                initial={{ scale: 0, rotate: -70, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 16 }}
                className="absolute -right-1.5 -top-1.5 text-[#C59B27]"
                aria-hidden="true"
              >
                <Flower2 className="h-4 w-4 fill-[#F2DC94]/40" />
              </motion.span>
            )}
          </button>
        ))}
      </div>

      {/* Royal Wreath Opening Screen */}
      <EnvelopeCover isOpen={isOpened} onOpen={handleOpenInvitation} language={language} />

      {/* Falling petals and blossoms */}
      <PetalCanvas isCoverVisible={!isOpened} />

      {/* Floating Music Control Button */}
      {isOpened && (
        <button
          onClick={toggleMusic}
          aria-label={isPlaying ? copy.app.musicOn : copy.app.musicOff}
          title={isPlaying ? copy.app.musicOn : copy.app.musicOff}
          className="fixed right-4 bottom-4 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#B58A45] bg-[#7B2926] text-[#FFFDF7] shadow-[0_10px_30px_rgba(105,59,45,.28)] transition hover:-translate-y-1"
        >
          {isPlaying ? <Disc3 className="h-5 w-5 animate-spin text-[#F1E4CF]" /> : <VolumeX className="h-5 w-5" />}
        </button>
      )}

      {/* Main Invitation Content */}
      <main className="relative z-20">
        <HeroSection
          language={language}
          isOpened={isOpened}
          isDateRevealed={isDateRevealed}
          onDateReveal={() => setIsDateRevealed(true)}
        />

        {isDateRevealed && (
          <>
            <EventsSection language={language} />
            <FamilySection language={language} />

            <footer className="invitation-footer pb-12 text-center px-4">
              <GoldDivider className="my-4" />
              <p className="footer-signature font-royal text-xl font-bold">Gokkul &amp; Neha</p>
              <p className="footer-message font-serif-elegant mt-1 text-base italic">{copy.footer}</p>
            </footer>
          </>
        )}
      </main>
    </div>
  );
}

export default App;