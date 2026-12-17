import { christmasTheme } from "../../config/seasonalTheme";

const flakes = Array.from({ length: 28 }, (_, index) => ({
  left: `${(index * 43 + 7) % 98}%`,
  delay: `${-((index * 7) % 14)}s`,
  duration: `${christmasTheme.animations.snowfallMinSeconds + ((index * 5) % (christmasTheme.animations.snowfallMaxSeconds - christmasTheme.animations.snowfallMinSeconds + 1))}s`,
  flake: index % 6 === 0,
  staticTop: `${12 + ((index * 37) % 78)}%`,
  size: `${index % 6 === 0 ? 10 + ((index * 3) % 3) : 4 + ((index * 3) % 7)}px`,
}));

function PineCorner({ side }: { side: "left" | "right" }) {
  return (
    <svg className={`christmas-pine christmas-pine--${side}`} viewBox="0 0 250 180" focusable="false">
      <defs>
        <radialGradient id={`bauble-red-${side}`} cx="32%" cy="26%" r="75%"><stop stopColor="#fff0d4" /><stop offset=".24" stopColor="#f05b4e" /><stop offset="1" stopColor="#8f1822" /></radialGradient>
        <radialGradient id={`bauble-gold-${side}`} cx="30%" cy="24%" r="75%"><stop stopColor="#fff9d6" /><stop offset=".3" stopColor="#f8cf56" /><stop offset="1" stopColor="#a76b13" /></radialGradient>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4C48 42 93 77 241 168" stroke="#103e35" strokeWidth="12" />
        <path d="M-5 56C49 69 119 91 220 174" stroke="#165b33" strokeWidth="8" />
        <path d="M28 4C65 40 126 72 248 117" stroke="#28764b" strokeWidth="7" />
        <g stroke="#103e35" strokeWidth="4">
          <path d="m37 31-25 2m25-2L18 14m25 27-29 8m29-8L23 28m43 23-30 10m30-10L47 33m34 39-34 4m34-4L58 53m49 28-32 9m32-9L91 64m48 39-36 5m36-5-17-27m39 51-38 2m38-2-17-22m47 42-37-2m37 2-14-20" />
        </g>
        <g stroke="#3c895b" strokeWidth="3.5">
          <path d="m53 43-5-26m13 35 11-27m-1 34-8-27m22 43 17-25m-7 31-1-28m24 42 21-20m-10 26 4-28m24 42 20-19m-7 25 4-27m19 39 25-15m-12 20 9-25" />
          <path d="m23 64-6-25m21 31 10-25m25 8-11-25m37 41 15-23m-6 28 1-25m32 32 19-18m-8 24 6-24m24 30 22-14m-11 20 10-22" />
        </g>
      </g>
      <g>
        <path d="M69 57v11m70 31v11m62 39v9" stroke="#c89a28" strokeWidth="2" />
        <path d="M64 54h10v5H64zM135 98h10v5h-10zM196 136h10v5h-10z" fill="#c89a28" />
        <circle cx="69" cy="79" r="11" fill={`url(#bauble-red-${side})`} stroke="#ffe6a3" strokeWidth="1.2" />
        <circle cx="140" cy="120" r="12" fill={`url(#bauble-gold-${side})`} stroke="#fff0b5" strokeWidth="1.2" />
        <circle cx="201" cy="158" r="9" fill={`url(#bauble-red-${side})`} stroke="#ffe6a3" strokeWidth="1.2" />
        <path d="M65 75q4-5 8-2M136 116q4-5 8-2M198 155q3-3 6-1" fill="none" stroke="#fff8df" strokeWidth="2" strokeLinecap="round" />
        <path d="m39 22 2.5 5.5 6 .7-4.5 4 .9 6-4.9-3-5.2 2.8 1.3-5.9-4.2-4.2 5.9-.5z" fill="#ffce39" stroke="#fff3bf" strokeWidth=".8" />
        <path d="m177 70 2 4.2 4.5.5-3.3 3 .7 4.4-3.9-2.2-3.8 2.1.8-4.3-3.2-3.1 4.4-.4z" fill="#ffce39" />
        <circle cx="100" cy="77" r="3.2" fill="#fff1c1" /><circle cx="178" cy="135" r="2.5" fill="#fff1c1" /><circle cx="86" cy="94" r="2.4" fill="#ffce39" />
      </g>
    </svg>
  );
}

export function ChristmasHeroDecorations({ decorations, snowfall }: { decorations: boolean; snowfall: boolean }) {
  return (
    <div className="christmas-hero-decor" aria-hidden="true">
      {decorations ? <><PineCorner side="left" /><PineCorner side="right" /></> : null}
      {snowfall ? <div className="christmas-snow">
        {flakes.map((flake, index) => <i key={index} className={flake.flake ? "christmas-snowflake" : "christmas-snow-dot"} style={{
          left: flake.left,
          animationDelay: flake.delay,
          animationDuration: flake.duration,
          "--snow-static-top": flake.staticTop,
          "--snow-size": flake.size,
        } as React.CSSProperties} />)}
      </div> : null}
    </div>
  );
}
