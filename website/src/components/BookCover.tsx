import { useEffect, useState } from "react";
import { safeUrl } from "../lib/catalog";

// Elegant palettes used for generated covers when a book has no artwork yet.
const PALETTES = [
  ["#3b2744", "#1f1426"], // plum
  ["#1f3a4a", "#12222c"], // deep teal
  ["#5a2f2f", "#2e1717"], // oxblood
  ["#2f3d2f", "#182018"], // forest
  ["#3d3550", "#1d1a28"], // indigo
  ["#6b4a2b", "#33230f"], // bronze
];

function paletteFor(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return PALETTES[h % PALETTES.length];
}

type Props = {
  title: string;
  /** Raw image URL from the catalogue (may be empty). */
  src?: string;
  alt?: string;
  note?: string;
  className?: string;
  contain?: boolean;
  eager?: boolean;
};

export function BookCover({ title, src, alt, note = "Cover coming soon", className = "", contain, eager }: Props) {
  const url = src ? safeUrl(src) : "";
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [url]);
  const showImage = url && !failed;
  const [a, b] = paletteFor(title || "book");

  return (
    <div className={`cover ${contain ? "cover-contain" : ""} ${className}`}>
      {showImage ? (
        <img src={url} alt={alt ?? `Cover of ${title}`} loading={eager ? "eager" : "lazy"} onError={() => setFailed(true)} />
      ) : (
        <div
          className="cover-ph"
          role="img"
          aria-label={`${title} – ${note.toLowerCase()}`}
          style={{ background: `radial-gradient(120% 80% at 50% 0%, rgba(255,255,255,.10), transparent 60%), linear-gradient(160deg, ${a}, ${b})` }}
        >
          <span className="ph-author">Anubhav Raval</span>
          <div>
            <svg className="ph-mark" viewBox="0 0 40 40" fill="none" stroke="#e2c08d" strokeWidth="1.2" aria-hidden="true" style={{ margin: "0 auto 14px", display: "block" }}>
              <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" opacity=".55" />
              <circle cx="20" cy="20" r="5" />
            </svg>
            <div className="ph-title">{title}</div>
            <div className="ph-rule" />
          </div>
          <span className="ph-note">{note}</span>
        </div>
      )}
    </div>
  );
}
