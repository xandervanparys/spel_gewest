// Light date helpers — Dutch, no external deps.

const RTF = new Intl.RelativeTimeFormat("nl", { numeric: "auto" });

const DIVISIONS: Array<{ amount: number; unit: Intl.RelativeTimeFormatUnit }> = [
  { amount: 60, unit: "second" },
  { amount: 60, unit: "minute" },
  { amount: 24, unit: "hour" },
  { amount: 7, unit: "day" },
  { amount: 4.34524, unit: "week" },
  { amount: 12, unit: "month" },
  { amount: Number.POSITIVE_INFINITY, unit: "year" },
];

export function timeAgoNL(input: string | Date): string {
  const date = typeof input === "string" ? new Date(input) : input;
  let duration = (date.getTime() - Date.now()) / 1000;
  for (const div of DIVISIONS) {
    if (Math.abs(duration) < div.amount) {
      return RTF.format(Math.round(duration), div.unit);
    }
    duration /= div.amount;
  }
  return RTF.format(Math.round(duration), "year");
}

export function formatPoints(p: number): string {
  return p > 0 ? `+${p}` : String(p);
}
