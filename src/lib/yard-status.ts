type Window = { start: number; end: number; day: string; until: string; from: string };

const windows: Record<string, Window> = {
  Wed: { start: 6 * 60, end: 16 * 60 + 30, day: "stredu", until: "16:30", from: "6:00" },
  Sat: { start: 8 * 60, end: 12 * 60, day: "sobotu", until: "12:00", from: "8:00" },
};

const week = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export type YardStatus = { open: boolean; label: string };

export function describeYard(now = new Date()): YardStatus {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Bratislava",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((part) => [part.type, part.value]),
  );
  const weekday = parts.weekday ?? "Mon";
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const today = windows[weekday];

  if (today && minutes < today.start) {
    return { open: false, label: `Zatvorené, otvárame dnes o ${today.from}` };
  }
  if (today && minutes < today.end) {
    return { open: true, label: `Dnes otvorené do ${today.until}` };
  }

  const index = week.indexOf(weekday);
  for (let step = 1; step <= 7; step += 1) {
    const next = windows[week[(index + step) % 7]];
    if (next) {
      const when = step === 1 ? "zajtra" : `v ${next.day}`;
      return { open: false, label: `Zatvorené, otvárame ${when} o ${next.from}` };
    }
  }
  return { open: false, label: "Zatvorené" };
}
