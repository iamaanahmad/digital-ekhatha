import { useMemo } from "react";
import { useLang } from "@/lib/i18n";

const LAT = 26.35;
const LON = 86.07;
const TIMEZONE_OFFSET = 5.5;

function toRad(d: number) { return d * Math.PI / 180; }
function toDeg(r: number) { return r * 180 / Math.PI; }

function calcPrayerTimes(date: Date) {
  const jd = Math.floor(date.getTime() / 86400000) + 2440587.5;
  const n = jd - 2451545.0;
  const L = (280.46 + 0.9856474 * n) % 360;
  const g = toRad((357.528 + 0.9856003 * n) % 360);
  const lambda = toRad(L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g));
  const epsilon = toRad(23.439 - 0.0000004 * n);
  const sinDec = Math.sin(epsilon) * Math.sin(lambda);
  const dec = Math.asin(sinDec);
  const eqt = (L - toDeg(Math.atan2(Math.cos(epsilon) * Math.sin(lambda), Math.cos(lambda)))) / 15;
  const transit = 12 - eqt - LON / 15 + TIMEZONE_OFFSET;
  const fajrAngle = toRad(18);
  const ishaAngle = toRad(17);
  const latRad = toRad(LAT);
  const sunriseHA = toDeg(Math.acos((-Math.sin(toRad(0.833)) - Math.sin(latRad) * sinDec) / (Math.cos(latRad) * Math.cos(dec))));
  const fajrHA = toDeg(Math.acos((-Math.sin(fajrAngle) - Math.sin(latRad) * sinDec) / (Math.cos(latRad) * Math.cos(dec))));
  const ishaHA = toDeg(Math.acos((-Math.sin(ishaAngle) - Math.sin(latRad) * sinDec) / (Math.cos(latRad) * Math.cos(dec))));
  const asrHA = toDeg(Math.atan(1 / (Math.tan(Math.abs(latRad - dec)) + 1)));
  const fmt = (h: number) => {
    const total = ((h % 24) + 24) % 24;
    const hr = Math.floor(total);
    const mn = Math.round((total - hr) * 60);
    const hh = hr % 12 === 0 ? 12 : hr % 12;
    const ampm = hr < 12 ? "AM" : "PM";
    return `${hh}:${mn.toString().padStart(2, "0")} ${ampm}`;
  };
  return {
    fajr: fmt(transit - fajrHA / 15),
    sunrise: fmt(transit - sunriseHA / 15),
    dhuhr: fmt(transit),
    asr: fmt(transit + asrHA / 15),
    maghrib: fmt(transit + sunriseHA / 15),
    isha: fmt(transit + ishaHA / 15),
  };
}

const PRAYER_LABELS: Record<string, { en: string; hi: string; ur: string; icon: string }> = {
  fajr:    { en: "Fajr",    hi: "फज्र",   ur: "فجر",   icon: "🌙" },
  dhuhr:   { en: "Dhuhr",   hi: "ज़ुहर",   ur: "ظہر",   icon: "☀️" },
  asr:     { en: "Asr",     hi: "अस्र",   ur: "عصر",   icon: "🌤️" },
  maghrib: { en: "Maghrib", hi: "मगरिब",  ur: "مغرب",  icon: "🌅" },
  isha:    { en: "Isha",    hi: "इशा",    ur: "عشاء",  icon: "🌃" },
};

export function NamazTimes() {
  const { language } = useLang();
  const times = useMemo(() => calcPrayerTimes(new Date()), []);

  const label = (key: string) => {
    const l = PRAYER_LABELS[key];
    return language === "ur" ? l.ur : language === "hi" ? l.hi : l.en;
  };

  const title = language === "ur" ? "نماز کا وقت" : language === "hi" ? "नमाज़ का वक्त" : "Prayer Times";
  const subtitle = language === "ur" ? "مدھوبنی، بہار" : language === "hi" ? "मधुबनी, बिहार" : "Madhubani, Bihar";

  return (
    <div className="rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 border border-primary/20 p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">🕌</span>
        <div>
          <h3 className="font-semibold text-primary text-sm">{title}</h3>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-1">
        {(["fajr", "dhuhr", "asr", "maghrib", "isha"] as const).map((key) => (
          <div key={key} className="text-center bg-background/70 rounded-xl py-2 px-1">
            <div className="text-base mb-1">{PRAYER_LABELS[key].icon}</div>
            <div className="text-[10px] font-medium text-primary leading-tight">{label(key)}</div>
            <div className="text-[11px] font-bold text-foreground mt-0.5 tabular-nums">{times[key]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
