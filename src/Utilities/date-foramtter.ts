
export function dateFormatter(
  dateString: string,
  locale: string = "eng-US",
) {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

  const seconds = Math.round(
    (new Date(dateString).getTime() - Date.now()) / 1000,
  );

  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1],
  ];

  for (const [unit, secs] of units) {
    if (Math.abs(seconds) >= secs || unit === "second") {
      return rtf.format(Math.round(seconds / secs), unit);
    }
  }

  return dateString;
}
