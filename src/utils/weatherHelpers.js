/**
 * Returns dynamic Tailwind atmospheric theme classes based on condition text and day/night state.
 */
export function getWeatherTheme(conditionText = "", isDay = 1) {
  const text = conditionText.toLowerCase();

  if (text.includes("thunder") || text.includes("storm")) {
    return {
      bg: "from-slate-950 via-indigo-950 to-purple-950",
      orb1: "bg-purple-600/25",
      orb2: "bg-indigo-500/20",
      accentText: "text-purple-300",
      badgeBg: "bg-purple-500/20 border-purple-400/30 text-purple-200",
    };
  }

  if (text.includes("rain") || text.includes("drizzle") || text.includes("shower")) {
    return {
      bg: "from-slate-950 via-sky-950 to-slate-900",
      orb1: "bg-cyan-500/20",
      orb2: "bg-blue-600/20",
      accentText: "text-cyan-300",
      badgeBg: "bg-cyan-500/20 border-cyan-400/30 text-cyan-200",
    };
  }

  if (text.includes("snow") || text.includes("ice") || text.includes("blizzard") || text.includes("sleet")) {
    return {
      bg: "from-slate-900 via-sky-950 to-indigo-950",
      orb1: "bg-sky-300/20",
      orb2: "bg-indigo-300/15",
      accentText: "text-sky-200",
      badgeBg: "bg-sky-400/20 border-sky-300/30 text-sky-100",
    };
  }

  if (text.includes("mist") || text.includes("fog") || text.includes("haze")) {
    return {
      bg: "from-slate-900 via-teal-950 to-slate-950",
      orb1: "bg-teal-400/20",
      orb2: "bg-slate-400/15",
      accentText: "text-teal-200",
      badgeBg: "bg-teal-400/20 border-teal-300/30 text-teal-100",
    };
  }

  if (text.includes("cloud") || text.includes("overcast")) {
    return isDay
      ? {
          bg: "from-slate-900 via-slate-800 to-sky-950",
          orb1: "bg-sky-400/20",
          orb2: "bg-slate-400/20",
          accentText: "text-sky-300",
          badgeBg: "bg-sky-500/20 border-sky-400/30 text-sky-200",
        }
      : {
          bg: "from-slate-950 via-slate-900 to-indigo-950",
          orb1: "bg-indigo-500/20",
          orb2: "bg-slate-600/20",
          accentText: "text-indigo-300",
          badgeBg: "bg-indigo-500/20 border-indigo-400/30 text-indigo-200",
        };
  }

  // Clear / Sunny
  return isDay
    ? {
        bg: "from-sky-950 via-blue-950 to-slate-950",
        orb1: "bg-amber-400/25",
        orb2: "bg-sky-400/25",
        accentText: "text-amber-300",
        badgeBg: "bg-amber-400/20 border-amber-300/30 text-amber-200",
      }
    : {
        bg: "from-slate-950 via-indigo-950 to-slate-950",
        orb1: "bg-indigo-500/25",
        orb2: "bg-violet-500/20",
        accentText: "text-indigo-300",
        badgeBg: "bg-indigo-500/20 border-indigo-400/30 text-indigo-200",
      };
}

export function getUvInfo(uv = 0) {
  if (uv <= 2) return { label: "Low", color: "text-emerald-400", bar: "bg-emerald-400", advice: "No protection needed." };
  if (uv <= 5) return { label: "Moderate", color: "text-amber-300", bar: "bg-amber-300", advice: "Wear sunglasses & SPF." };
  if (uv <= 7) return { label: "High", color: "text-orange-400", bar: "bg-orange-400", advice: "Seek shade midday." };
  if (uv <= 10) return { label: "Very High", color: "text-rose-400", bar: "bg-rose-400", advice: "Extra sun protection." };
  return { label: "Extreme", color: "text-fuchsia-400", bar: "bg-fuchsia-400", advice: "Avoid direct sun." };
}

export function getAqiInfo(epaIndex) {
  switch (epaIndex) {
    case 1:
      return { label: "Good", color: "text-emerald-400", bg: "bg-emerald-500/15 border-emerald-400/30" };
    case 2:
      return { label: "Moderate", color: "text-amber-300", bg: "bg-amber-500/15 border-amber-400/30" };
    case 3:
      return { label: "Sensitive", color: "text-orange-400", bg: "bg-orange-500/15 border-orange-400/30" };
    case 4:
      return { label: "Unhealthy", color: "text-rose-400", bg: "bg-rose-500/15 border-rose-400/30" };
    case 5:
      return { label: "Very Unhealthy", color: "text-purple-400", bg: "bg-purple-500/15 border-purple-400/30" };
    case 6:
      return { label: "Hazardous", color: "text-red-500", bg: "bg-red-500/15 border-red-400/30" };
    default:
      return { label: "N/A", color: "text-slate-400", bg: "bg-slate-500/15 border-slate-400/30" };
  }
}

export function formatLocalDateTime(localtime = "") {
  if (!localtime) return "";
  const [datePart, timePart] = localtime.split(" ");
  if (!datePart) return localtime;
  const date = new Date(`${datePart}T${timePart || "00:00"}`);
  if (Number.isNaN(date.getTime())) return localtime;
  return date.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatDayName(dateStr = "", index = 0) {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

export function formatHourLabel(timeStr = "") {
  const parts = timeStr.split(" ");
  if (parts.length < 2) return timeStr;
  const hourNum = parseInt(parts[1].split(":")[0], 10);
  if (Number.isNaN(hourNum)) return parts[1];
  if (hourNum === 0) return "12 AM";
  if (hourNum === 12) return "12 PM";
  return hourNum > 12 ? `${hourNum - 12} PM` : `${hourNum} AM`;
}
