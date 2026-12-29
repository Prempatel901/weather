import { formatDayName, formatHourLabel } from "../utils/weatherHelpers";

export function ForecastSection({ forecastDays = [], localtime = "", unit = "C" }) {
  if (!forecastDays.length) return null;

  // Build next 14 hours from current local time
  const currentEpoch = localtime ? Math.floor(new Date(localtime.replace(" ", "T")).getTime() / 1000) : 0;
  const allHours = forecastDays.flatMap((day) => day.hour || []);
  const upcomingHours = allHours
    .filter((h) => !currentEpoch || h.time_epoch >= currentEpoch - 1800)
    .slice(0, 14);

  // Compute global min/max across forecast days for temperature range bar
  const temps = forecastDays.flatMap((d) => [
    unit === "C" ? d.day.mintemp_c : d.day.mintemp_f,
    unit === "C" ? d.day.maxtemp_c : d.day.maxtemp_f,
  ]);
  const globalMin = Math.min(...temps);
  const globalMax = Math.max(...temps);
  const tempSpan = Math.max(globalMax - globalMin, 1);

  return (
    <div className="space-y-6">
      {/* Hourly Forecast */}
      {upcomingHours.length > 0 && (
        <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-6 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Hourly Forecast
            </h2>
            <span className="text-xs text-slate-400">Next {upcomingHours.length} hours</span>
          </div>

          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
            {upcomingHours.map((hour, idx) => {
              const temp = Math.round(unit === "C" ? hour.temp_c : hour.temp_f);
              const isNow = idx === 0;
              return (
                <div
                  key={hour.time_epoch}
                  className={`flex min-w-[78px] sm:min-w-[88px] flex-col items-center justify-between rounded-2xl border px-3 py-3.5 transition ${
                    isNow
                      ? "border-sky-400/40 bg-sky-500/15 shadow-lg shadow-sky-950/30"
                      : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07]"
                  }`}
                >
                  <span className={`text-xs font-medium ${isNow ? "text-sky-200" : "text-slate-300"}`}>
                    {isNow ? "Now" : formatHourLabel(hour.time)}
                  </span>

                  <img
                    src={`https:${hour.condition.icon}`}
                    alt={hour.condition.text}
                    className="my-2 h-10 w-10 object-contain"
                    loading="lazy"
                  />

                  <span className="text-base font-semibold text-white">{temp}°</span>

                  <span className="mt-1 text-[11px] font-medium text-sky-300/90">
                    {hour.chance_of_rain > 0 ? `${hour.chance_of_rain}%` : "—"}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Multi-Day Forecast */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-6 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            {forecastDays.length}-Day Forecast
          </h2>
          <span className="text-xs text-slate-400">Min / Max Range</span>
        </div>

        <div className="divide-y divide-white/10">
          {forecastDays.map((day, index) => {
            const minT = Math.round(unit === "C" ? day.day.mintemp_c : day.day.mintemp_f);
            const maxT = Math.round(unit === "C" ? day.day.maxtemp_c : day.day.maxtemp_f);
            const leftPct = ((minT - globalMin) / tempSpan) * 100;
            const widthPct = Math.max(((maxT - minT) / tempSpan) * 100, 8);

            return (
              <div
                key={day.date}
                className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
              >
                <div className="w-24 sm:w-28 shrink-0">
                  <p className="text-sm font-semibold text-white">{formatDayName(day.date, index)}</p>
                  <p className="truncate text-xs text-slate-400">{day.day.condition.text}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <img
                    src={`https:${day.day.condition.icon}`}
                    alt={day.day.condition.text}
                    className="h-9 w-9 object-contain"
                    loading="lazy"
                  />
                  {day.day.daily_chance_of_rain > 0 && (
                    <span className="hidden xs:inline-block rounded-full bg-sky-500/15 px-2 py-0.5 text-[11px] font-medium text-sky-300">
                      {day.day.daily_chance_of_rain}%
                    </span>
                  )}
                </div>

                <div className="flex flex-1 items-center justify-end gap-2.5 sm:gap-3 max-w-[220px]">
                  <span className="w-8 text-right text-xs sm:text-sm text-slate-400">{minT}°</span>
                  <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-sky-400 via-amber-300 to-orange-400"
                      style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    />
                  </div>
                  <span className="w-8 text-left text-xs sm:text-sm font-semibold text-white">{maxT}°</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
