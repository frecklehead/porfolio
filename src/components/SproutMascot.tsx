import { useId } from "react";

export default function SproutMascot({ dressFilter }: { dressFilter?: string }) {
  const gradient = useId();

  return (
    <svg viewBox="0 0 112 112" aria-hidden="true" className="block h-auto w-full overflow-visible">
      <defs>
        <linearGradient id={gradient} x1=".18" x2=".81" y1="0" y2="1">
          <stop stopColor="#fff8e2" />
          <stop offset="1" stopColor="#f5c98f" />
        </linearGradient>
      </defs>
      <ellipse cx="54" cy="105" rx="30" ry="4" fill="#17382b" opacity=".16" />
      <g fill="none" stroke="#17382b" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: dressFilter }}>
        <path d="M53 37C54 26 58 19 64 14" />
        <path d="M55 24C42 25 34 20 32 9c13-3 23 3 23 15Z" fill="#a4c880" />
        <path d="M57 23C57 12 66 6 79 6c0 11-8 18-22 17Z" fill="#74ac85" />
        <path d="M38 87c-6 2-14 6-14 11 0 6 16 6 21-3m26-8c6 2 14 6 14 11 0 6-16 6-21-3" fill="#e6a882" />
        <path d="M54 29c23 0 44 18 45 40 1 19-15 28-44 28-29 0-46-9-45-28 1-22 20-40 44-40Z" fill={`url(#${gradient})`} />
        <path d="M15 68c-8 1-10 7-4 12m83-12c8 1 10 7 4 12" />
      </g>
      <path d="M26 49c5-6 11-9 18-11" fill="none" stroke="#fffdf0" strokeWidth="4" strokeLinecap="round" />
      <g stroke="#17382b" fill="#17382b">
        <ellipse cx="39" cy="66" rx="4" ry="5.5" />
        <ellipse cx="70" cy="66" rx="4" ry="5.5" />
        <path d="M50 72q5 8 10 0" fill="none" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g fill="#fffdf0">
        <circle cx="38" cy="64" r="1.2" />
        <circle cx="69" cy="64" r="1.2" />
      </g>
      <g fill="#e58c88" opacity=".7">
        <ellipse cx="30" cy="75" rx="6.5" ry="3.3" />
        <ellipse cx="79" cy="75" rx="6.5" ry="3.3" />
      </g>
    </svg>
  );
}
