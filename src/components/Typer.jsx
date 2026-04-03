import { useState, useEffect } from "react";

export default function Typer({ text, delay = 0, speed = 52 }) {
  const [s, setS] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const t = setTimeout(() => {
      const iv = setInterval(() => {
        if (i < text.length) {
          setS(text.slice(0, ++i));
        } else {
          clearInterval(iv);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(iv);
    }, delay);
    return () => clearTimeout(t);
  }, [text, delay, speed]);

  return (
    <span>
      {s}
      {!done && <span style={{ animation: "blink 1s infinite" }}>|</span>}
    </span>
  );
}
