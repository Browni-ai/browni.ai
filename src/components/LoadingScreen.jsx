import { useState, useEffect } from "react";

export default function LoadingScreen({ onDone }) {
  const [out, setOut] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setOut(true);
      setTimeout(onDone, 650);
    }, 2300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center transition-opacity duration-[650ms]"
      style={{
        zIndex: 99997,
        background: "linear-gradient(135deg,#1A0A02 0%,#3B1F0E 50%,#2D1509 100%)",
        opacity: out ? 0 : 1,
        pointerEvents: out ? "none" : "all",
      }}
    >
      <div className="animate-logo-in">
        <div className="font-display font-extrabold text-[56px] text-cream tracking-[-2px]">
          brow<span className="text-gold">ni</span>
        </div>
        <div className="text-center text-cream/40 text-xs tracking-[3px] mt-1">
          AI SERVICES AGENCY
        </div>
      </div>
      <div className="w-[200px] h-[3px] bg-cream/10 rounded-sm mt-11 overflow-hidden">
        <div className="h-full bg-[linear-gradient(90deg,#C8860A,#D4A017)] rounded-sm animate-load-bar" />
      </div>
    </div>
  );
}
