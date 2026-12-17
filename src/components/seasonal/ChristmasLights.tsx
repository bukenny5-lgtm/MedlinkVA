const bulbs = Array.from({ length: 17 }, (_, i) => i);

export function ChristmasLights() {
  return (
    <div className="christmas-lights" aria-hidden="true">
      <svg className="christmas-lights__wire" viewBox="0 0 1600 24" preserveAspectRatio="none">
        <path d="M0 4 C240 20 360 20 560 11 C760 2 850 2 1040 11 C1240 20 1380 20 1600 4" />
      </svg>
      <div className="christmas-lights__bulbs">
        {bulbs.map((bulb) => <i key={bulb} className={`christmas-bulb christmas-bulb--${bulb % 5}`} />)}
      </div>
    </div>
  );
}
