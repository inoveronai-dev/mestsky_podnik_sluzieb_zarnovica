"use client";

import { Snowflake, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const storageKey = "msps-alert-zima-2026";

export function SeasonAlert() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(window.localStorage.getItem(storageKey) !== "1");
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="on-dark bg-asphalt text-white">
      <div className="site-container flex items-center gap-3 py-2">
        <Snowflake aria-hidden className="h-5 w-5 shrink-0 text-[#9fd3ff]" strokeWidth={2} />
        <p className="min-w-0 flex-1 text-sm leading-snug">
          <span className="font-bold">Zimná údržba 2026/2027:</span>{" "}
          <Link href="/dokumenty/operacny-plan-zimnej-udrzby-2026-2027.pdf" className="font-bold text-gold underline decoration-2 underline-offset-4">
            operačný plán (PDF)
          </Link>
        </p>
        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
          aria-label="Zavrieť upozornenie"
          onClick={() => {
            try {
              window.localStorage.setItem(storageKey, "1");
            } catch {}
            setVisible(false);
          }}
        >
          <X aria-hidden className="h-5 w-5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
