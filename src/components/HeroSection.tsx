import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { COPY, type Language } from '../data/translations';
import { ScratchDateCard } from './ScratchDateCard';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const HeroSection = ({
  language,
  isOpened,
  isDateRevealed,
  onDateReveal,
}: {
  language: Language;
  isOpened: boolean;
  isDateRevealed: boolean;
  onDateReveal: () => void;
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const copy = COPY[language].hero;

  useEffect(() => {
    const target = new Date(WEDDING_DATA.couple.weddingDateISO).getTime();
    const updateTimer = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    updateTimer();
    const interval = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="editorial-hero relative z-20 mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-7">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
        className="editorial-shell"
      >
        <div className="editorial-topline">
          <span>{copy.invitationTitle}</span>
          <span className="editorial-topline-date">{copy.invitationDate}</span>
        </div>

        <div className="editorial-couple">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }} className="editorial-person editorial-groom">
            <p>{copy.groom}</p>
            <h1>{copy.groomFirstName}</h1>
            <div className={`editorial-monogram${isOpened ? ' editorial-monogram-visible' : ''}`}>G</div>
          </motion.div>

          <div className={`editorial-ampersand${isOpened ? ' editorial-ampersand-visible' : ''}`}>
            <span aria-hidden="true">&amp;</span>
            <Heart className="editorial-ampersand-heart" aria-hidden="true" />
            <span className="editorial-heart-shower" aria-hidden="true">
              <Heart />
              <Heart />
              <Heart />
              <Heart />
              <Heart />
              <Heart />
            </span>
          </div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }} className="editorial-person editorial-bride">
            <p>{copy.bride}</p>
            <h1>{copy.brideFirstName}</h1>
            <div className={`editorial-monogram${isOpened ? ' editorial-monogram-visible' : ''}`}>N</div>
          </motion.div>
        </div>

        <div className="editorial-art">
          <img
            src={`${import.meta.env.BASE_URL}images/ceremonies/vivah.png`}
            alt="Bride and groom holding hands"
          />
          <div>
            <p>{copy.invocation}</p>
            <span>{copy.invitation}</span>
          </div>
        </div>

        <div className="editorial-details">
          <article>
            <p className="editorial-label">{copy.groom}</p>
            <h2>{copy.groomFullName}</h2>
            <p>{copy.groomParents}</p>
            <p>{copy.groomHometown}</p>
          </article>
          <article>
            <p className="editorial-label">{copy.bride}</p>
            <h2>{copy.brideFullName}</h2>
            <p>{copy.brideParents}</p>
            <p>{copy.brideHometown}</p>
          </article>
        </div>

        <a
          className="editorial-location"
          href={WEDDING_DATA.venues.ramakrishna.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPin className="h-4 w-4" />
          <span>
            <strong>{COPY[language].events.venues.ramakrishna}</strong>
            <small>{COPY[language].events.addresses.ramakrishna}</small>
          </span>
        </a>

        <ScratchDateCard isRevealed={isDateRevealed} onReveal={onDateReveal} language={language} />

        {isDateRevealed && (
          <div className="editorial-countdown">
            <p>{copy.countdown}</p>
            <div>
              {[
                [copy.days, timeLeft.days],
                [copy.hours, timeLeft.hours],
                [copy.minutes, timeLeft.minutes],
                [copy.seconds, timeLeft.seconds],
              ].map(([label, value]) => (
                <span key={String(label)}>
                  <strong>{String(value).padStart(2, '0')}</strong>
                  <small>{label}</small>
                </span>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
};
