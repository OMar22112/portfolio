"use client";

import { useEffect, useState } from "react";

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

/** Local time in Egypt. Renders the plain label on the server, the time after mount. */
export function Clock() {
  const [text, setText] = useState("Egypt");
  useEffect(() => {
    setText(fmt());
    const id = setInterval(() => setText(fmt()), 20000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock num mute" id="clock">
      {text}
    </span>
  );
}
