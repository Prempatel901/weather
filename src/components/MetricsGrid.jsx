import { getAqiInfo, getUvInfo } from "../utils/weatherHelpers";

export function MetricsGrid({ current, astro, unit = "C" }) {
  if (!current) return null;

  const uvInfo = getUvInfo(current.uv);
  const epaIndex = current.air_quality?.["us-epa-index"];
  const aqiInfo = getAqiInfo(epaIndex);

  const windSpeed = unit === "C" ? `${current.wind_kph} km/h` : `${current.wind_mph} mph`;
  const gustSpeed = unit === "C" ? `${current.gust_kph} km/h` : `${current.gust_mph} mph`;
  const dewPoint =
    current.dewpoint_c !== undefined
      ? `${Math.round(unit === "C" ? current.dewpoint_c : current.dewpoint_f)}°${unit}`
      : "—";
  const visibility = unit === "C" ? `${current.vis_km} km` : `${current.vis_miles} mi`;
  const precip = unit === "C" ? `${current.precip_mm} mm` : `${current.precip_in} in`;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
          Atmospheric Details
        </h2>
        <span className="text-xs text-slate-400">Live Telemetry</span>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
        {/* Wind */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 backdrop-blur-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Wind</span>
            <span
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sky-300"
              title={`Direction: ${current.wind_dir} (${current.wind_degree}°)`}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform duration-500"
                style={{ transform: `rotate(${current.wind_degree || 0}deg)` }}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0l-5 5m5-5l5 5" />
              </svg>
            </span>
          </div>
          <div className="mt-3">
            <p className="text-xl sm:text-2xl font-bold text-white">{windSpeed}</p>
            <p className="mt-1 text-xs text-slate-400">
              Dir: <span className="text-slate-200 font-medium">{current.wind_dir}</span> · Gusts{" "}
              <span className="text-slate-200 font-medium">{gustSpeed}</span>
            </p>
          </div>
        </div>

        {/* Humidity & Dew Point */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 backdrop-blur-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Humidity</span>
            <span className="text-xs font-semibold text-cyan-300">Dew {dewPoint}</span>
          </div>
          <div className="mt-3">
            <p className="text-xl sm:text-2xl font-bold text-white">{current.humidity}%</p>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"
                style={{ width: `${Math.min(current.humidity || 0, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* UV Index */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 backdrop-blur-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">UV Index</span>
            <span className={`text-xs font-semibold ${uvInfo.color}`}>{uvInfo.label}</span>
          </div>
          <div className="mt-3">
            <p className="text-xl sm:text-2xl font-bold text-white">{current.uv ?? "—"}</p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full ${uvInfo.bar} transition-all duration-500`}
                style={{ width: `${Math.min(((current.uv || 0) / 11) * 100, 100)}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400 truncate">{uvInfo.advice}</p>
          </div>
        </div>

        {/* Pressure */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 backdrop-blur-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Pressure</span>
            <span className="text-xs text-slate-400">hPa</span>
          </div>
          <div className="mt-3">
            <p className="text-xl sm:text-2xl font-bold text-white">{current.pressure_mb} hPa</p>
            <p className="mt-1 text-xs text-slate-400">{current.pressure_in} inHg</p>
          </div>
        </div>

        {/* Visibility */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 backdrop-blur-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Visibility</span>
            <span className="text-xs text-slate-400">Clear view</span>
          </div>
          <div className="mt-3">
            <p className="text-xl sm:text-2xl font-bold text-white">{visibility}</p>
            <p className="mt-1 text-xs text-slate-400">
              {current.vis_km >= 10 ? "Excellent clarity" : current.vis_km >= 5 ? "Moderate haze" : "Low visibility"}
            </p>
          </div>
        </div>

        {/* Cloud Cover & Precipitation */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 backdrop-blur-xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Clouds & Rain</span>
            <span className="text-xs text-sky-300">{precip}</span>
          </div>
          <div className="mt-3">
            <p className="text-xl sm:text-2xl font-bold text-white">{current.cloud}%</p>
            <p className="mt-1 text-xs text-slate-400">Cloud cover · Precip {precip}</p>
          </div>
        </div>

        {/* Air Quality */}
        <div className="col-span-2 rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 backdrop-blur-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Air Quality (US EPA)
            </span>
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${aqiInfo.bg} ${aqiInfo.color}`}>
              {epaIndex ? `Index ${epaIndex} · ${aqiInfo.label}` : "Unavailable"}
            </span>
          </div>
          {current.air_quality ? (
            <div className="mt-3 grid grid-cols-4 gap-2 text-center">
              <div className="rounded-2xl bg-white/[0.04] p-2">
                <p className="text-[11px] text-slate-400">PM2.5</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {Math.round(current.air_quality.pm2_5 ?? 0)}
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-2">
                <p className="text-[11px] text-slate-400">PM10</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {Math.round(current.air_quality.pm10 ?? 0)}
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-2">
                <p className="text-[11px] text-slate-400">O₃</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {Math.round(current.air_quality.o3 ?? 0)}
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-2">
                <p className="text-[11px] text-slate-400">NO₂</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {Math.round(current.air_quality.no2 ?? 0)}
                </p>
              </div>
            </div>
          ) : (
            <p className="mt-3 text-xs text-slate-400">Air quality telemetry not provided for this location.</p>
          )}
        </div>
      </div>

      {/* Sun & Moon Astro Strip */}
      {astro && (
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 backdrop-blur-xl">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Sun & Moon Cycle
            </h3>
            <span className="rounded-full border border-indigo-400/25 bg-indigo-500/15 px-3 py-0.5 text-xs font-medium text-indigo-200">
              {astro.moon_phase} · {astro.moon_illumination}% lit
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl bg-white/[0.03] p-3">
              <p className="text-[11px] uppercase tracking-wider text-amber-300/80">Sunrise</p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-white">{astro.sunrise}</p>
            </div>
            <div className="rounded-2xl bg-white/[0.03] p-3">
              <p className="text-[11px] uppercase tracking-wider text-orange-300/80">Sunset</p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-white">{astro.sunset}</p>
            </div>
            <div className="rounded-2xl bg-white/[0.03] p-3">
              <p className="text-[11px] uppercase tracking-wider text-indigo-300/80">Moonrise</p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-white">{astro.moonrise}</p>
            </div>
            <div className="rounded-2xl bg-white/[0.03] p-3">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Moonset</p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-white">{astro.moonset}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
