import { useRef, useEffect } from "react";

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: -200, y: -200 });
  const rpos = useRef({ x: -200, y: -200 });
  const hov = useRef(false);

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dot.current) {
        dot.current.style.left = e.clientX + "px";
        dot.current.style.top = e.clientY + "px";
      }
    };
    document.addEventListener("mousemove", move);

    const setHov = (v) => () => { hov.current = v; };
    const els = document.querySelectorAll("button,a,[data-hov]");
    els.forEach((el) => {
      el.addEventListener("mouseenter", setHov(true));
      el.addEventListener("mouseleave", setHov(false));
    });

    let raf;
    const tick = () => {
      rpos.current.x += (pos.current.x - rpos.current.x) * 0.13;
      rpos.current.y += (pos.current.y - rpos.current.y) * 0.13;
      if (ring.current) {
        ring.current.style.left = rpos.current.x + "px";
        ring.current.style.top = rpos.current.y + "px";
        ring.current.style.transform = `translate(-50%,-50%) scale(${hov.current ? 2 : 1})`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      document.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={dot}
        className="fixed w-2 h-2 rounded-full bg-brown-dark -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ zIndex: 99999 }}
      />
      <div
        ref={ring}
        className="fixed w-[34px] h-[34px] rounded-full border-2 border-gold pointer-events-none transition-transform duration-[250ms]"
        style={{ zIndex: 99998, transform: "translate(-50%,-50%)" }}
      />
    </>
  );
}
