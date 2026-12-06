import { usePreferences } from '../../context/preferences';

/** Infinite marquee of topics currently being explored. */
export function Exploring() {
  const { t } = usePreferences();
  const items = t.exploring.items;
  return (
    <section className="exploring-strip" aria-label={t.exploring.label}>
      <p className="eyebrow container">
        <span /> {t.exploring.label}
      </p>
      <div className="marquee">
        <ul className="marquee-track">
          {[...items, ...items].map((item, i) => (
            <li key={i} aria-hidden={i >= items.length ? 'true' : undefined}>
              <span>{String((i % items.length) + 1).padStart(2, '0')}</span>
              {item}
              <i aria-hidden="true">✦</i>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
