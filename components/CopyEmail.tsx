"use client";

import { useEffect, useRef, useState } from "react";

/** Copies the address; if the clipboard is blocked, selects the link text instead. */
export function CopyEmail({ email, targetId }: { email: string; targetId: string }) {
  const [label, setLabel] = useState("Copy email");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const selectText = () => {
    const el = document.getElementById(targetId);
    if (el) window.getSelection()?.selectAllChildren(el);
    setLabel("Selected, press Ctrl+C");
  };

  const copy = () => {
    if (!navigator.clipboard) return selectText();
    navigator.clipboard.writeText(email).then(() => {
      setLabel("Copied");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setLabel("Copy email"), 1600);
    }, selectText);
  };

  return (
    <button className="copy" id="copy" type="button" onClick={copy}>
      {label}
    </button>
  );
}
