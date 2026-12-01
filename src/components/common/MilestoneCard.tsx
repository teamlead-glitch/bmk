/* eslint-disable @next/next/no-img-element -- CMS photo and icon (any host, any size) */
import type { Milestone } from '@/types/timeline';

/** Longest description a card shows (characters, before the "...") */
const DESC_LIMIT = 180;

/** Long text cut at a word end within the limit, plus "..." */
function shorten(value: string) {
  const s = value.replace(/\s+/g, ' ').trim();
  if (s.length <= DESC_LIMIT) return s;
  const cut = s.slice(0, DESC_LIMIT + 1).replace(/\s+\S*$/, '').slice(0, DESC_LIMIT);
  return `${cut.replace(/[\s.,;:]+$/, '')}...`;
}

/** Timeline milestone card (homepage timeline and About › Our journey).
 *  "is-active" (photo + navy state) is toggled by the parent's scroll/hover logic. */
export function MilestoneCard({ m }: { m: Milestone }) {
  // A JPG/WEBP upload has no transparency: the card's tint filter (globals.css, which turns a
  // transparent SVG/PNG black or white) would turn it into a solid square, so it is switched off
  // here and the icon is shown as uploaded, in a round crop
  const opaque = /\.(jpe?g|webp)(\?|$)/i.test(m.icon);
  return (
    <li className="milestone" data-tone="dark">
      {/* Alt texts come from the admin (Image alt text / Icon alt text) */}
      <div className="m-bg">{m.image && <img src={m.image} alt={m.imageAlt} loading="lazy" />}</div>
      {/* shrink-0: a long title/description never squeezes the icon circle */}
      <span className="m-icon-wrap shrink-0">
        <img
          className="m-icon"
          src={m.icon}
          alt={m.iconAlt}
          width={32}
          height={32}
          style={opaque ? { filter: 'none', borderRadius: '9999px', objectFit: 'contain' } : undefined}
        />
      </span>
      <div className="m-text">
        <p className="m-year">{m.year}</p>
        <p className="m-title">{m.title}</p>
        {m.description && <p className="m-desc">{shorten(m.description)}</p>}
      </div>
    </li>
  );
}
