"use client";

import { useSyncExternalStore } from "react";

const fmt = () => {
  try {
    return (
      "Egypt " +
      new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit" }).format(new Date())
    );
  } catch {
    return "Egypt";
  }
};

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 20000);
  return () => clearInterval(id);
};

/** Local time in Egypt. The server renders the plain label; the browser shows the time. */
export function Clock() {
  const text = useSyncExternalStore(subscribe, fmt, () => "Egypt");
  return (
    <span className="clock num mute" id="clock">
      {text}
    </span>
  );
}
