import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useReveal } from "../hooks/useReveal";

export default function SvcCard({ s, delay }) {
  const navigate = useNavigate();
  const [ref, vis] = useReveal();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(32px)",
        transition: `opacity .6s ease ${delay}ms, transform .6s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      <div
        className="svc-card will-change-transform"
        style={{
          transform: hovered ? "translateY(-6px)" : "translateY(0)",
          transition: "transform .2s ease, box-shadow .2s ease",
          boxShadow: hovered
            ? "0 12px 28px rgba(0,0,0,0.09)"
            : "0 0 0 rgba(0,0,0,0)",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => navigate(`/services/${s.id}`)}
      >
        <div className="c-icon p-2 bg-[#FDF6EC] rounded-lg text-brown-dark">
          {s.icon}
        </div>
        <h3 className="font-display font-bold text-[15.5px] mb-2 text-brown-dark">
          {s.name}
        </h3>
        <p className="text-[13.5px] text-brown-light leading-[1.55] mb-4">
          {s.tagline}
        </p>
        <span className="text-[13px] text-gold font-semibold">
          Learn More →
        </span>
      </div>
    </div>
  );
}
