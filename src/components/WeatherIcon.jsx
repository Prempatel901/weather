/**
 * Creative animated SVG weather illustration based on condition text and day/night.
 */
export function WeatherIcon({ condition = "", isDay = 1, className = "w-24 h-24" }) {
  const text = condition.toLowerCase();

  if (text.includes("thunder") || text.includes("storm")) {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="stormCloud" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>
        <path
          d="M28 58h44a14 14 0 0 0 2-27.8A18 18 0 0 0 39 24a16 16 0 0 0-15 16.5A13 13 0 0 0 28 58Z"
          fill="url(#stormCloud)"
          className="animate-float-slow"
        />
        <path
          d="M52 54l-8 16h9l-5 16 16-20h-9l6-12h-9Z"
          fill="#facc15"
          className="drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]"
        />
      </svg>
    );
  }

  if (text.includes("rain") || text.includes("drizzle") || text.includes("shower")) {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="rainCloud" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
        </defs>
        <path
          d="M28 56h44a14 14 0 0 0 2-27.8A18 18 0 0 0 39 22a16 16 0 0 0-15 16.5A13 13 0 0 0 28 56Z"
          fill="url(#rainCloud)"
          className="animate-float-slow"
        />
        <line x1="36" y1="64" x2="32" y2="78" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="50" y1="66" x2="46" y2="82" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="64" y1="64" x2="60" y2="78" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (text.includes("snow") || text.includes("sleet") || text.includes("ice")) {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
        <path
          d="M28 56h44a14 14 0 0 0 2-27.8A18 18 0 0 0 39 22a16 16 0 0 0-15 16.5A13 13 0 0 0 28 56Z"
          fill="#e2e8f0"
          className="animate-float-slow"
        />
        <circle cx="35" cy="70" r="3" fill="#bae6fd" />
        <circle cx="50" cy="76" r="3.5" fill="#e0f2fe" />
        <circle cx="65" cy="69" r="3" fill="#bae6fd" />
      </svg>
    );
  }

  if (text.includes("partly") || text.includes("mist") || text.includes("fog")) {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
        {isDay ? (
          <circle cx="38" cy="36" r="14" fill="#fbbf24" className="drop-shadow-[0_0_14px_rgba(251,191,36,0.7)]" />
        ) : (
          <path
            d="M42 22a14 14 0 1 0 15 19 11 11 0 0 1-15-19Z"
            fill="#c7d2fe"
            className="drop-shadow-[0_0_10px_rgba(199,210,254,0.6)]"
          />
        )}
        <path
          d="M30 66h42a13 13 0 0 0 2-25.8A16 16 0 0 0 42 35a14 14 0 0 0-13 14.5A12 12 0 0 0 30 66Z"
          fill="#e2e8f0"
          fillOpacity="0.92"
          className="animate-float-slow"
        />
      </svg>
    );
  }

  if (text.includes("cloud") || text.includes("overcast")) {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
        <path
          d="M28 64h44a14 14 0 0 0 2-27.8A18 18 0 0 0 39 30a16 16 0 0 0-15 16.5A13 13 0 0 0 28 64Z"
          fill="#cbd5e1"
          className="animate-float-slow"
        />
        <path
          d="M20 70h38a10 10 0 0 0 1-19.9A13 13 0 0 0 34 45a11 11 0 0 0-10 11.5A9 9 0 0 0 20 70Z"
          fill="#94a3b8"
          fillOpacity="0.7"
        />
      </svg>
    );
  }

  // Clear / Sunny
  if (isDay) {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r="20"
          fill="#fbbf24"
          className="drop-shadow-[0_0_22px_rgba(251,191,36,0.8)]"
        />
        <g stroke="#fde047" strokeWidth="4" strokeLinecap="round">
          <line x1="50" y1="12" x2="50" y2="21" />
          <line x1="50" y1="79" x2="50" y2="88" />
          <line x1="12" y1="50" x2="21" y2="50" />
          <line x1="79" y1="50" x2="88" y2="50" />
          <line x1="23" y1="23" x2="29" y2="29" />
          <line x1="71" y1="71" x2="77" y2="77" />
          <line x1="77" y1="23" x2="71" y2="29" />
          <line x1="29" y1="71" x2="23" y2="77" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
      <path
        d="M58 22a24 24 0 1 0 24 31 19 19 0 0 1-24-31Z"
        fill="#c7d2fe"
        className="drop-shadow-[0_0_16px_rgba(165,180,252,0.65)]"
      />
      <circle cx="72" cy="28" r="2.5" fill="#e0e7ff" />
      <circle cx="80" cy="40" r="1.8" fill="#e0e7ff" />
    </svg>
  );
}
