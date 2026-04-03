import { useRef, useEffect } from "react";

export default function Particles({ opacity = 1 }) {
  const cv = useRef(null);

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    let raf;

    const resize = () => {
      c.width = c.offsetWidth;
      c.height = c.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);

    const N = 65;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: Math.random() * 2.4 + 0.6,
      gold: Math.random() > 0.58,
      a: Math.random() * 0.55 + 0.18,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      pts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > c.width) p.vx *= -1;
        if (p.y < 0 || p.y > c.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle =
          (p.gold ? "#C8860A" : "#FDF6EC") +
          Math.round(p.a * 255)
            .toString(16)
            .padStart(2, "0");
        ctx.fill();
      });
      for (let i = 0; i < N; i++)
        for (let j = i + 1; j < N; j++) {
          const dx = pts[j].x - pts[i].x,
            dy = pts[j].y - pts[i].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 128) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(200,134,10,${(1 - d / 128) * 0.17})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={cv}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        opacity,
      }}
    />
  );
}
