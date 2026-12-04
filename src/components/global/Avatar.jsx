import { useState } from "react";

const TONES = [
  "bg-brand-100 text-brand-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-violet-100 text-violet-700",
  "bg-sky-100 text-sky-700",
  "bg-rose-100 text-rose-700",
];

const getInitials = (name) =>
  String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const getTone = (name) => {
  const text = String(name || "");
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) % TONES.length;
  return TONES[hash];
};

// Profile picture. When there is no picture, or it fails to load,
// the person's initials are shown on a soft coloured circle instead.
// Size comes from `className` (for example "h-8 w-8").
export default function Avatar({ src, name, className = "h-8 w-8" }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showImage = src && failedSrc !== src;
  const initials = getInitials(name);

  if (showImage) {
    return (
      <img
        src={src}
        alt={name || ""}
        onError={() => setFailedSrc(src)}
        className={`shrink-0 rounded-full bg-ink-100 object-cover ${className}`}
      />
    );
  }
  return (
    <span
      aria-label={name || undefined}
      className={`flex shrink-0 select-none items-center justify-center rounded-full text-[0.8em] font-semibold ${
        initials ? getTone(name) : "bg-ink-100 text-ink-400"
      } ${className}`}
    >
      {initials || "?"}
    </span>
  );
}
