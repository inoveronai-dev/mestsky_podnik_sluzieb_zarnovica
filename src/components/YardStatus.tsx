"use client";

import { useEffect, useState } from "react";
import { describeYard, type YardStatus as YardState } from "@/lib/yard-status";

type Tone = "light" | "dark";

export function YardStatus({
  className = "",
  tone = "light",
  compact = false,
}: {
  className?: string;
  tone?: Tone;
  /** Krátka verzia: len „Otvorené do 16:30“ alebo „Zatvorené“. */
  compact?: boolean;
}) {
  const [status, setStatus] = useState<YardState | null>(null);

  useEffect(() => {
    const update = () => setStatus(describeYard(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const open = status?.open;
  const full = status?.label ?? "Streda 6:00 – 16:30, sobota 8:00 – 12:00";
  const label = compact && status ? (status.open ? full.replace("Dnes otvorené", "Otvorené") : "Zatvorené") : full;

  const dot = open ? "bg-[#2fd27a]" : status ? "bg-[#ff5a4d]" : "bg-muted";
  const text =
    tone === "dark"
      ? open
        ? "text-[#8ef0b8]"
        : status
          ? "text-[#ffb3aa]"
          : "text-white"
      : open
        ? "text-open"
        : status
          ? "text-closed"
          : "text-ink";

  return (
    <span className={`inline-flex items-center gap-2 font-bold leading-snug ${className}`} role="status">
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden>
        {open ? <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2fd27a] opacity-60 motion-reduce:hidden" /> : null}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${dot}`} />
      </span>
      <span className={text}>{label}</span>
    </span>
  );
}
