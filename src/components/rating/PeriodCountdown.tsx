import type { RatingSettings } from "@/db/entities";
import { Countdown, type CountdownText } from "./Countdown";
import { countdownRange, isPeriodOver } from "./period-label";

/**
 * The countdown of a fixed period. Once the period is over the server shows that its final results are on screen,
 * with no clock; a rolling period (the last N days) has no countdown.
 */
export function PeriodCountdown({ settings, now, t, className = "" }: { settings: RatingSettings; now: number; t: CountdownText; className?: string }) {
  const range = countdownRange(settings);
  if (!range) return null;
  if (isPeriodOver(settings, now)) {
    return <p className={`rounded-xl bg-dark-2 px-4 py-2.5 text-sm font-semibold ${className}`}>{t.ended}</p>;
  }
  return <Countdown from={range.from} to={range.to} renderedAt={now} t={t} className={className} />;
}
