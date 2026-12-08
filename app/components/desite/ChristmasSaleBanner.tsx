"use client";

import { useEffect, useState } from "react";
import styles from "./ChristmasSaleBanner.module.css";

export default function ChristmasSaleBanner() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    // Medianoche que inicia el 16 de diciembre de 2026.
    // Usa la zona horaria local de cada visitante.
    const deadline = new Date(2026, 11, 16, 0, 0, 0).getTime();

    const update = () => {
      const seconds = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000)
      );

      setRemaining(seconds);
      return seconds;
    };

    const timer = window.setInterval(() => {
      if (update() === 0) {
        window.clearInterval(timer);
      }
    }, 1000);

    if (update() === 0) {
      window.clearInterval(timer);
    }

    return () => window.clearInterval(timer);
  }, []);

  if (remaining === 0) return null;

  const units = [
    {
      label: "Days",
      value: remaining === null
        ? null
        : Math.floor(remaining / 86400),
    },
    {
      label: "Hours",
      value: remaining === null
        ? null
        : Math.floor((remaining % 86400) / 3600),
    },
    {
      label: "Minutes",
      value: remaining === null
        ? null
        : Math.floor((remaining % 3600) / 60),
    },
    {
      label: "Seconds",
      value: remaining === null
        ? null
        : remaining % 60,
    },
  ];

  return (
    <aside aria-label="Christmas sale" className={styles.banner} lang="en" translate="no">
      <span className={styles.snowflake} aria-hidden="true">
        ❄
      </span>

      <svg
        className={styles.ornaments}
        viewBox="0 0 180 160"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M35 0v46M100 0v78M155 0v30"
          stroke="#f4d58d"
          strokeWidth="2"
        />

        <path
          d="M28 46h14v8H28zM93 78h14v8H93zM148 30h14v8h-14z"
          fill="#f4d58d"
        />

        <circle
          cx="35"
          cy="75"
          r="25"
          fill="#12573f"
          stroke="#f4d58d"
          strokeWidth="2"
        />

        <circle
          cx="100"
          cy="112"
          r="30"
          fill="#edcc82"
        />

        <circle
          cx="155"
          cy="54"
          r="20"
          fill="#12573f"
          stroke="#f4d58d"
          strokeWidth="2"
        />

        <path
          d="M10 75h50M35 50c-14 16-14 34 0 50 14-16 14-34 0-50M74 100l52 24M74 112l42 20M139 47l31 14"
          stroke="#fff4d4"
          strokeOpacity=".65"
          strokeWidth="2"
        />
      </svg>

      <div className={styles.inner}>
        <div>
          <p className={styles.title}>
            The Christmas sale is live now!
          </p>
        </div>

        <div className={styles.countdown}>
          <div
            role="timer"
            aria-live="off"
            aria-label="Time remaining in the Christmas sale"
            className={styles.units}
          >
            {units.map(({ label, value }) => (
              <div key={label} className={styles.unit}>
                <span className={styles.number}>
                  {value === null
                    ? "--"
                    : String(value).padStart(2, "0")}
                </span>

                <span className={styles.label}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

