"use client";

import { useEffect, useState } from "react";

/** Live time + weekday, as on the original board. Renders "—" until mounted to avoid a hydration mismatch. */
export default function Clock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="clock">
      <span id="clock">
        {now ? now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—"}
      </span>
      <small id="clockDay">{now ? now.toLocaleDateString([], { weekday: "long" }) : ""}</small>
    </div>
  );
}
