"use client";

import { useEffect, useState } from "react";

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  return {
    jours: Math.floor(ms / 86_400_000),
    heures: Math.floor((ms / 3_600_000) % 24),
    minutes: Math.floor((ms / 60_000) % 60),
  };
}

export default function Countdown({ dateISO }: { dateISO: string }) {
  const target = new Date(dateISO).getTime();
  const [left, setLeft] = useState<ReturnType<typeof diff> | null>(null);

  useEffect(() => {
    const tick = () => setLeft(diff(target));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [target]);

  const units = left ?? { jours: 0, heures: 0, minutes: 0 };

  return (
    <div className="countdown" aria-label="Compte à rebours avant le mariage" suppressHydrationWarning>
      {Object.entries(units).map(([label, value]) => (
        <div key={label} className="countdown-unit">
          <span className="countdown-value" suppressHydrationWarning>
            {left ? value : "–"}
          </span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
