import { useCallback, useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COPY, type Language } from '../data/translations';

interface EnvelopeCoverProps {
  isOpen: boolean;
  onOpen: () => void;
  language: Language;
}

export const EnvelopeCover = ({ isOpen, onOpen, language }: EnvelopeCoverProps) => {
  const touchStartYRef = useRef<number | null>(null);
  const triggeredRef = useRef(false);
  const reduceMotion = useReducedMotion();
  const copy = COPY[language].cover;
  const guestName = useMemo(() => new URLSearchParams(window.location.search).get('to')?.trim() || '', []);

  const triggerOpen = useCallback(() => {
    if (triggeredRef.current || isOpen) return;
    triggeredRef.current = true;
    if (!reduceMotion) {
      confetti({
        particleCount: 55,
        spread: 72,
        origin: { y: 0.6 },
        colors: ['#7B2926', '#B58A45', '#F1E4CF', '#693B2D'],
      });
    }
    onOpen();
  }, [isOpen, onOpen, reduceMotion]);

  useEffect(() => {
    if (isOpen) return;
    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) > 10) triggerOpen();
    };
    const handleTouchStart = (event: TouchEvent) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };
    const handleTouchMove = (event: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const currentY = event.touches[0]?.clientY ?? touchStartYRef.current;
      if (Math.abs(touchStartYRef.current - currentY) > 18) triggerOpen();
    };
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isOpen, triggerOpen]);

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={
            reduceMotion
              ? { opacity: 0, transition: { duration: 0.15 } }
              : { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }
          }
          onClick={triggerOpen}
          className="invitation-cover fixed inset-0 z-50 cursor-pointer overflow-hidden"
        >
          <div className="cover-grid" aria-hidden="true" />
          <div className="cover-kolam" aria-hidden="true" />
          <img
            src={`${import.meta.env.BASE_URL}images/ceremonies/ganesh.png`}
            alt="Lord Ganesha"
            className="cover-emblem"
          />

          {guestName && (
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5 }}
              className="cover-guest"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {copy.warmlyInviting} · {guestName}
            </motion.p>
          )}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.18, duration: reduceMotion ? 0 : 0.8 }}
            className="cover-copy"
          >
            <p className="cover-eyebrow">{copy.weddingInvitation}</p>
            <div className="cover-names">
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : 0.38, duration: reduceMotion ? 0 : 0.55 }}
              >
                {language === 'hi' ? 'गोकुल' : language === 'ta' ? 'கோகுல்' : language === 'te' ? 'గోక్కుల్' : 'Gokkul'}
              </motion.span>
              <motion.i
                initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: reduceMotion ? 0 : 0.58, duration: reduceMotion ? 0 : 0.45 }}
              >
                &
              </motion.i>
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : 0.72, duration: reduceMotion ? 0 : 0.55 }}
              >
                {language === 'hi' ? 'नेहा' : language === 'ta' ? 'நேஹா' : language === 'te' ? 'నేహా' : 'Neha'}
              </motion.span>
            </div>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduceMotion ? 0 : 0.92, duration: reduceMotion ? 0 : 0.5 }}
              className="cover-date"
            >
              20 · 01 · 2027
            </motion.p>
            <svg className="cover-diya" viewBox="0 0 48 42" width="48" height="42" fill="none" aria-hidden="true">
              <path d="M24 3c5 7 4 11 0 14-4-3-5-7 0-14Z" />
              <path d="M7 25c2 8 8 12 17 12s15-4 17-12H7Z" />
              <path d="M12 25c3-4 6-5 12-5s9 1 12 5M18 40h12" />
            </svg>
          </motion.div>

          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="cover-open"
          >
            <span>{copy.tapToOpen}</span>
            <ArrowDown className="h-4 w-4" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
