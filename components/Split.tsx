import { Fragment } from "react";

/** Text split into masked words (or characters) for the rise-in motion. Screen readers get the plain text. */
export function Split({ text, by = "word" }: { text: string; by?: "word" | "char" }) {
  const parts = by === "char" ? Array.from(text) : text.trim().split(/\s+/);
  return (
    <>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {parts.map((p, i) => (
          <Fragment key={i}>
            {by === "word" && i > 0 ? " " : null}
            <span className="sw">
              <span>{p}</span>
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
