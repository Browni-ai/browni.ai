import { useReveal } from "../hooks/useReveal";

export default function CSCard({ cs, delay }) {
  const [ref, vis] = useReveal();

  return (
    <div
      ref={ref}
      className="bg-white rounded-[20px] overflow-hidden"
      style={{
        boxShadow: "0 4px 24px rgba(59,31,14,.07)",
        opacity: vis ? 1 : 0,
        transform: vis ? "translateX(0)" : "translateX(-40px)",
        transition: `opacity .7s ease ${delay}ms, transform .7s ease ${delay}ms`,
      }}
    >
      <div className="bg-[linear-gradient(135deg,#3B1F0E,#1A0A02)] px-7 py-[30px]">
        <div className="text-[11px] tracking-[2px] text-gold font-semibold mb-[7px]">
          {cs.industry.toUpperCase()}
        </div>
        <div className="font-display text-[22px] font-extrabold text-cream mb-[18px]">
          {cs.company}
        </div>
        <div className="flex gap-6">
          {cs.metrics.map((m) => (
            <div key={m.label}>
              <div className="font-display text-[28px] font-extrabold text-gold">{m.value}</div>
              <div className="text-xs text-cream/60 mt-[2px]">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="px-7 py-[26px]">
        <p className="text-[14.5px] leading-[1.7] text-brown-light italic mb-[14px]">"{cs.quote}"</p>
        <div className="text-[13px] font-semibold text-brown-dark">— {cs.author}</div>
      </div>
    </div>
  );
}
