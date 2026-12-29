import { useEffect, useState } from "react";
import { ForecastSection } from "./components/ForecastSection";
import { MetricsGrid } from "./components/MetricsGrid";
import { WeatherIcon } from "./components/WeatherIcon";
import { formatLocalDateTime, getWeatherTheme } from "./utils/weatherHelpers";

const API_KEY = "1cfb31bedec94e8ab70171248262806";
const QUICK_CITIES = ["Patna", "New Delhi", "Nalanda", "Rajgir", "Faridabad", "Gurgaon"];

function App() {
  const [weather, setWeather] = useState(null);
  const [place, setPlace] = useState("Patna");
  const [searchInput, setSearchInput] = useState("");
  const [unit, setUnit] = useState("C");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const query = encodeURIComponent(place.trim());
        let response = await fetch(
          `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${query}&days=5&aqi=yes&alerts=yes`
        );
        let data = await response.json();

        // Fallback to current.json if forecast endpoint returns an API plan restriction
        if (!response.ok && response.status !== 400) {
          response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${query}&aqi=yes`
          );
          data = await response.json();
        }

        if (ignore) return;

        if (data.error) {
          setError(data.error.message || "Could not find that location.");
        } else {
          setWeather(data);
        }
      } catch (err) {
        if (!ignore) {
          setError("Unable to reach weather service. Please check your connection.");
          console.error("Weather fetch error:", err);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    if (place) {
      fetchWeather();
    }

    return () => {
      ignore = true;
    };
  }, [place]);

  function handleSearch(e) {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (!trimmed) return;
    setPlace(trimmed);
  }

  function handleUseMyLocation() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLoading(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = `${pos.coords.latitude.toFixed(4)},${pos.coords.longitude.toFixed(4)}`;
        setSearchInput("");
        setPlace(coords);
      },
      () => {
        setLoading(false);
        setError("Location permission denied. Please search for a city manually.");
      },
      { timeout: 10000 }
    );
  }

  const current = weather?.current;
  const location = weather?.location;
  const forecastDays = weather?.forecast?.forecastday || [];
  const todayForecast = forecastDays[0];
  const alerts = weather?.alerts?.alert || [];

  const theme = getWeatherTheme(current?.condition?.text, current?.is_day ?? 1);

  const mainTemp = current ? Math.round(unit === "C" ? current.temp_c : current.temp_f) : "--";
  const feelsLike = current ? Math.round(unit === "C" ? current.feelslike_c : current.feelslike_f) : "--";
  const highTemp = todayForecast
    ? Math.round(unit === "C" ? todayForecast.day.maxtemp_c : todayForecast.day.maxtemp_f)
    : null;
  const lowTemp = todayForecast
    ? Math.round(unit === "C" ? todayForecast.day.mintemp_c : todayForecast.day.mintemp_f)
    : null;

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden bg-gradient-to-br ${theme.bg} text-slate-100 transition-colors duration-700`}
    >
      {/* Ambient Glowing Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className={`animate-pulse-glow absolute -top-28 -left-24 h-80 w-80 sm:h-[28rem] sm:w-[28rem] rounded-full blur-3xl ${theme.orb1}`}
        />
        <div
          className={`animate-pulse-glow absolute -bottom-32 -right-20 h-80 w-80 sm:h-[30rem] sm:w-[30rem] rounded-full blur-3xl ${theme.orb2}`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
        {/* Top Header & Search Bar */}
        <header className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-inner">
                <span className="text-xl">⛅</span>
              </div>
              <div>
                <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                  SkyPulse
                </h1>
                <p className="text-xs text-slate-400">Real-time Atmospheric Intelligence</p>
              </div>
            </div>

            {/* Mobile Unit Toggle */}
            <div className="flex lg:hidden items-center rounded-xl border border-white/15 bg-white/5 p-1 backdrop-blur-md">
              {["C", "F"].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnit(u)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                    unit === u ? "bg-white text-slate-900 shadow" : "text-slate-300 hover:text-white"
                  }`}
                >
                  °{u}
                </button>
              ))}
            </div>
          </div>

          {/* Search Controls */}
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center lg:max-w-2xl lg:justify-end">
            <form onSubmit={handleSearch} className="relative flex flex-1 items-center">
              <svg
                className="pointer-events-none absolute left-4 h-4 w-4 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 6.5 6.5a7.5 7.5 0 0 0 10.15 10.15Z"
                />
              </svg>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search city, zip, or coordinates..."
                className="h-12 w-full rounded-2xl border border-white/15 bg-white/[0.07] pl-11 pr-24 text-sm sm:text-base text-white placeholder-slate-400 backdrop-blur-xl outline-none transition focus:border-sky-400/60 focus:bg-white/[0.11]"
              />
              <button
                type="submit"
                className="absolute right-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 transition hover:bg-sky-400 active:scale-95 cursor-pointer"
              >
                Search
              </button>
            </form>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleUseMyLocation}
                title="Use my current location"
                className="flex h-12 flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.07] px-4 text-xs sm:text-sm font-medium text-slate-200 backdrop-blur-xl transition hover:bg-white/[0.14] active:scale-95 cursor-pointer"
              >
                <svg className="h-4 w-4 text-sky-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v2m0 16v2M2 12h2m16 0h2m-4 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" />
                </svg>
                <span>My Location</span>
              </button>

              {/* Desktop Unit Toggle */}
              <div className="hidden lg:flex h-12 items-center rounded-2xl border border-white/15 bg-white/[0.07] p-1 backdrop-blur-xl">
                {["C", "F"].map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`h-full rounded-xl px-3.5 text-sm font-semibold transition cursor-pointer ${
                      unit === u ? "bg-white text-slate-950 shadow" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    °{u}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Quick Cities Bar */}
        <div className="no-scrollbar mb-6 flex items-center gap-2 overflow-x-auto pb-1">
          <span className="shrink-0 text-xs font-medium text-slate-400 mr-1">Quick jump:</span>
          {QUICK_CITIES.map((city) => {
            const active = location?.name?.toLowerCase() === city.toLowerCase();
            return (
              <button
                key={city}
                type="button"
                onClick={() => {
                  setSearchInput("");
                  setPlace(city);
                }}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "border-sky-400/50 bg-sky-500/20 text-sky-200"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:bg-white/[0.09]"
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/15 px-4 py-3 text-sm text-rose-200 backdrop-blur-md">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError("")}
              className="rounded-lg px-2 py-1 text-xs font-semibold text-rose-100 hover:bg-rose-400/20"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Weather Alerts Banner */}
        {alerts.length > 0 && (
          <div className="mb-6 rounded-2xl border border-amber-400/35 bg-amber-500/15 px-4 py-3 text-sm text-amber-100 backdrop-blur-md">
            <p className="font-semibold text-amber-200">
              ⚠ Weather Alert: {alerts[0].headline || alerts[0].event}
            </p>
            {alerts[0].desc && (
              <p className="mt-1 line-clamp-2 text-xs text-amber-100/80">{alerts[0].desc}</p>
            )}
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && !weather ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 animate-pulse">
            <div className="h-80 rounded-3xl bg-white/10 lg:col-span-5" />
            <div className="h-80 rounded-3xl bg-white/10 lg:col-span-7" />
            <div className="h-48 rounded-3xl bg-white/10 lg:col-span-12" />
          </div>
        ) : weather ? (
          <main className={`space-y-6 transition-opacity duration-300 ${loading ? "opacity-60" : "opacity-100"}`}>
            {/* Top Bento: Hero + Forecasts */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              {/* Hero Current Weather Card */}
              <section className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl lg:col-span-5 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{current?.is_day ? "Daytime" : "Nighttime"}</span>
                    </div>
                    <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                      {location?.name}
                    </h2>
                    <p className="mt-1 text-sm text-slate-300">
                      {[location?.region, location?.country].filter(Boolean).join(", ")}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {formatLocalDateTime(location?.localtime)}
                    </p>
                  </div>

                  <WeatherIcon
                    condition={current?.condition?.text}
                    isDay={current?.is_day}
                    className="h-24 w-24 sm:h-28 sm:w-28 shrink-0"
                  />
                </div>

                {/* Big Temperature */}
                <div className="my-8 flex flex-wrap items-end justify-between gap-4">
                  <div className="flex items-start">
                    <span className="font-display text-7xl sm:text-8xl font-bold leading-none tracking-tighter text-white">
                      {mainTemp}
                    </span>
                    <span className="mt-2 text-2xl sm:text-3xl font-semibold text-slate-300">
                      °{unit}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-left sm:text-right">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 text-xs sm:text-sm font-semibold ${theme.badgeBg}`}
                    >
                      {current?.condition?.text}
                    </span>
                    <p className="text-sm text-slate-300">
                      Feels like <span className="font-semibold text-white">{feelsLike}°{unit}</span>
                    </p>
                    {highTemp !== null && lowTemp !== null && (
                      <p className="text-xs text-slate-400">
                        H: <span className="text-slate-200 font-medium">{highTemp}°</span> · L:{" "}
                        <span className="text-slate-200 font-medium">{lowTemp}°</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Bottom Quick Coordinates & Updated Info */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-slate-400">
                  <span>
                    Lat {location?.lat?.toFixed(2)}° · Lon {location?.lon?.toFixed(2)}°
                  </span>
                  <span>Updated {current?.last_updated?.split(" ")[1] || "now"}</span>
                </div>
              </section>

              {/* Hourly & Multi-Day Forecasts */}
              <div className="lg:col-span-7">
                <ForecastSection
                  forecastDays={forecastDays}
                  localtime={location?.localtime}
                  unit={unit}
                />
              </div>
            </div>

            {/* Detailed Metrics Bento Grid */}
            <MetricsGrid current={current} astro={todayForecast?.astro} unit={unit} />
          </main>
        ) : null}
      </div>
    </div>
  );
}

export default App;
