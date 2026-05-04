import { useLang } from "@/lib/i18n";
import { useGetNamazTimes } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

const PRAYER_LABELS: Record<string, { en: string; hi: string; ur: string; icon: string }> = {
  fajr:    { en: "Fajr",    hi: "फज्र",   ur: "فجر",   icon: "🌙" },
  dhuhr:   { en: "Dhuhr",   hi: "ज़ुहर",   ur: "ظہر",   icon: "☀️" },
  asr:     { en: "Asr",     hi: "अस्र",   ur: "عصر",   icon: "🌤️" },
  maghrib: { en: "Maghrib", hi: "मगरिब",  ur: "مغرب",  icon: "🌅" },
  isha:    { en: "Isha",    hi: "इशा",    ur: "عشاء",  icon: "🌃" },
};

export function NamazTimes() {
  const { language } = useLang();
  const { data: times, isLoading } = useGetNamazTimes();

  const label = (key: string) => {
    const l = PRAYER_LABELS[key];
    return language === "ur" ? l.ur : language === "hi" ? l.hi : l.en;
  };

  const title = language === "ur" ? "نماز کا وقت" : language === "hi" ? "نمाز کا وقت — एखठा मस्जिद" : "Prayer Times — Ekhatha Masjid";
  const subtitle = language === "ur" ? "مقامی مسجد کا اوقات نماز" : language === "hi" ? "स्थानीय मस्जिद द्वारा निर्धारित" : "As set by local Masjid";

  return (
    <div className="rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 border border-primary/20 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">🕌</span>
          <div>
            <h3 className="font-semibold text-primary text-sm">{title}</h3>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
        </div>
      </div>
      {isLoading ? (
        <div className="grid grid-cols-5 gap-1">
          {Array(5).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      ) : times ? (
        <div className="grid grid-cols-5 gap-1">
          {(["fajr", "dhuhr", "asr", "maghrib", "isha"] as const).map((key) => (
            <div key={key} className="text-center bg-background/70 rounded-xl py-2 px-1">
              <div className="text-base mb-1">{PRAYER_LABELS[key].icon}</div>
              <div className="text-[10px] font-medium text-primary leading-tight">{label(key)}</div>
              <div className="text-[11px] font-bold text-foreground mt-0.5 tabular-nums">{times[key]}</div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
