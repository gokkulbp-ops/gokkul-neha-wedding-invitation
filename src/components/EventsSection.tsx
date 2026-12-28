import { motion } from 'framer-motion';
import { Flower2, Heart, MapPin, PartyPopper, Sparkles, Sprout } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import type { Language } from '../data/translations';
import { COPY } from '../data/translations';

const eventIcons: Record<string, { icon: LucideIcon; color: string }> = {
  'pandha-kaal': { icon: Sprout, color: '#3D7A45' },
  nalangu: { icon: Flower2, color: '#B84869' },
  muhurtham: { icon: Heart, color: '#A12D47' },
  reception: { icon: PartyPopper, color: '#A66B12' },
};

const localizeDigits = (value: string, language: Language) =>
  language === 'hi' ? value.replace(/\d/g, (digit) => '०१२३४५६७८९'[Number(digit)]) : value;

export const EventsSection = ({ language }: { language: Language }) => {
  const copy = COPY[language].events;

  return (
    <section id="events" className="relative z-20 mx-auto max-w-5xl px-4 py-16">
      <div className="temple-heading text-center">
        <p>{copy.eyebrow}</p>
        <h2>{copy.title}</h2>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {WEDDING_DATA.events.map((event, index) => {
          const venue = WEDDING_DATA.venues[event.venueId];
          const eventIcon = eventIcons[event.id] || { icon: Sparkles, color: '#8B1E3F' };
          const EventIcon = eventIcon.icon;
          const [dateDay, dateMonth, dateYear] = event.date.split(' ');
          const [time, period] = event.time.split(' ');
          const localizedDate = `${copy.weekdays[event.day] || event.day} · ${localizeDigits(dateDay, language)} ${copy.months[dateMonth] || dateMonth} ${localizeDigits(dateYear, language)}`;
          const localizedTime = `${localizeDigits(time, language)} ${copy.timeSuffix[period] || period}`;

          return (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08 }}
              className="temple-event-card"
            >
              <div className="temple-event-art" style={{ color: eventIcon.color }} aria-hidden="true">
                <EventIcon />
              </div>
              <div className="temple-event-mark" aria-hidden="true">
                <EventIcon className="h-8 w-8 drop-shadow-sm" color={eventIcon.color} strokeWidth={2.5} />
              </div>
              <div className="temple-event-body">
                <p className="temple-event-date">{localizedDate} · {localizedTime}</p>
                <h3>{copy.titles[event.id] || event.title}</h3>
                <p className="temple-event-subtitle">{copy.subtitles[event.id] || event.subtitle}</p>

                <a href={venue.mapUrl} target="_blank" rel="noopener noreferrer" className="temple-venue-link">
                  <MapPin className="h-4 w-4" />
                  <span>
                    <strong>{copy.venues[event.venueId] || venue.name}</strong>
                    <small>{copy.addresses[event.venueId] || venue.address}</small>
                  </span>
                </a>

                {event.dressCode && (
                  <p className="temple-dress-code">
                    {copy.dressCode} {copy.attire[event.id] || event.dressCode}
                  </p>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
