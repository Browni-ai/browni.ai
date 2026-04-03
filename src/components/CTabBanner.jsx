import { useReveal } from "../hooks/useReveal";

export default function Reveal({ children, dir = "", delay = 0, style = {} }) {
  const [ref, vis] = useReveal();
  const cls = dir ? `reveal-${dir}` : "reveal";

  return (
    <div
      ref={ref}
      className={`${cls} ${vis ? "show" : ""}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}
