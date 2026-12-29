import { useLanguage } from '../i18n';

export function Portrait() {
  const { t } = useLanguage();

  return (
    <figure className="portrait">
      <img
        src="/images/sumin-cho.jpeg"
        alt={t.aboutPhotoAlt}
        width="1896"
        height="1659"
        fetchPriority="high"
      />
      <figcaption>
        <span className="sr-only" lang="en">
          Software, AI, Research
        </span>
        <svg className="portrait-seal" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="60" fill="var(--green)" />
          <defs>
            <path id="seal-type" d="M 15,60 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0" />
          </defs>
          <text fill="currentColor" fontSize="11.5" fontWeight="800">
            <textPath href="#seal-type" textLength="282" lengthAdjust="spacing">
              {'SOFTWARE • AI • RESEARCH • '}
            </textPath>
          </text>
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M30 55 89 34 68 93 56 68 30 55Zm15 1.5 13 6.7 19-19-32 12.3ZM62 67l5.4 11.2 10.4-27Z"
          />
        </svg>
      </figcaption>
    </figure>
  );
}
