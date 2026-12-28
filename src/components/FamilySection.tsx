import { Phone, Users } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { COPY, type Language } from '../data/translations';

const brideFamilyLabels: Record<Language, string> = {
  en: "Bride's Family",
  hi: 'वधू का परिवार',
  ta: 'மணமகள் குடும்பம்',
  te: 'వధువు కుటుంబం',
};

export const FamilySection = ({ language }: { language: Language }) => {
  const copy = COPY[language].family;
  const family = WEDDING_DATA.family;

  return (
    <section id="family" className="relative z-20 mx-auto max-w-4xl px-4 py-10">
      <div className="temple-family-panel">
        <div className="text-center">
          <p className="temple-kicker">{copy.eyebrow}</p>
          <h2 className="temple-title">{copy.title}</h2>
        </div>

        <div className="temple-family-grid">
          <article>
            <Users className="temple-family-icon" />
            <p className="temple-family-role">{copy.groomFamily}</p>
            <h3>{copy.groomFullName}</h3>
            <p>{copy.groomParents}</p>
            <p className="temple-family-place">{copy.groomHometown}</p>

            <div className="temple-contact-list">
              <a href={`tel:${family.groomFamily.contactPhone}`} className="temple-contact">
                <Phone className="h-4 w-4" />
                {copy.contactName} · {family.groomFamily.contactDisplay}
              </a>
            </div>
          </article>

          <article>
            <Users className="temple-family-icon" />
            <p className="temple-family-role">{brideFamilyLabels[language]}</p>
            <h3>{copy.brideFullName}</h3>
            <p>{copy.brideParents}</p>
            <p className="temple-family-place">{copy.brideHometown}</p>

            <div className="temple-contact-list">
              {family.brideFamily.contacts.map((contact) => (
                <a key={contact.name} href={`tel:${contact.phone}`} className="temple-contact">
                  <Phone className="h-4 w-4" />
                  {copy.brideContactName} · {contact.display}
                </a>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
