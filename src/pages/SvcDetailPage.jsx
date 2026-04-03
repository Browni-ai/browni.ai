import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Particles from "../components/Particles";
import Reveal from "../components/Reveal";
import { SERVICES } from "../data";

export default function SvcDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const s = SERVICES.find((x) => x.id === id) || SERVICES[0];
  const [ckVis, setCkVis] = useState(false);
  const ckRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setCkVis(true); }, { threshold: 0.08 });
    if (ckRef.current) obs.observe(ckRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="pt-[72px]">
      {/* Hero */}
      <div
        className="py-24 px-10 text-center relative overflow-hidden flex items-center justify-center min-h-[380px]"
        style={{ background: "linear-gradient(135deg,#120602,#3B1F0E 45%,#2A1207)" }}
      >
        <Particles />
        <div className="relative z-[2]">
          <div className="text-[64px] mb-5 animate-float">{s.icon}</div>
          <h1 className="font-display font-extrabold text-[50px] text-cream tracking-[-2px] mb-4">{s.name}</h1>
          <p className="text-[20px] text-gold font-semibold font-display">{s.tagline}</p>
        </div>
      </div>

      {/* Overview */}
      <section className="max-w-[900px] mx-auto py-20 px-10">
        <Reveal>
          <div className="text-gold font-display font-semibold text-[13px] tracking-[2px] mb-4">OVERVIEW</div>
          <p className="text-[18px] leading-[1.82] text-brown-light">{s.desc}</p>
        </Reveal>
      </section>

      {/* What's included */}
      <section className="bg-cream-warm py-20 px-10">
        <div className="max-w-[900px] mx-auto">
          <Reveal style={{ marginBottom: 40 }}>
            <div className="text-gold font-display font-semibold text-[13px] tracking-[2px] mb-3">WHAT'S INCLUDED</div>
            <h2 className="text-[36px] font-extrabold tracking-[-1px]">Everything You Get</h2>
          </Reveal>
          <div ref={ckRef} className="grid grid-cols-1 min-[901px]:grid-cols-2 gap-[14px]">
            {s.bullets.map((b, i) => (
              <div
                key={i}
                className="bg-white rounded-xl px-5 py-[18px] flex items-start gap-[14px]"
                style={{
                  opacity: ckVis ? 1 : 0,
                  transform: ckVis ? "translateX(0)" : "translateX(-20px)",
                  transition: `opacity .5s ease ${i * 90}ms, transform .5s ease ${i * 90}ms`,
                }}
              >
                <div
                  className="w-6 h-6 rounded-full bg-gold flex items-center justify-center flex-shrink-0 mt-[1px]"
                  style={{ animation: ckVis ? `checkPop .4s ease ${i * 90 + 180}ms both` : "none" }}
                >
                  <span className="text-white text-[13px] font-bold">✓</span>
                </div>
                <span className="text-[15px] leading-[1.55] text-brown-dark">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 px-10 max-w-[900px] mx-auto">
        <Reveal>
          <div className="text-gold font-display font-semibold text-[13px] tracking-[2px] mb-3">WHO IT'S FOR</div>
          <h2 className="text-[36px] font-extrabold tracking-[-1px] mb-[30px]">Built for These Industries</h2>
          <div className="flex flex-wrap gap-3">
            {s.industries.map((ind) => (
              <div
                key={ind}
                className="bg-white border border-brown-dark/10 rounded-xl px-[22px] py-[13px] text-[15px] text-brown-dark font-medium"
              >
                {ind}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <div className="bg-cream-warm py-16 px-10 text-center">
        <Reveal>
          <h2 className="text-[32px] font-extrabold mb-[14px]">Ready to get started?</h2>
          <p className="text-[16.5px] text-brown-light mb-7">Book your free AI call and we'll map out your automation plan.</p>
          <button
            className="btn-gold"
            style={{ fontSize: 16, padding: "16px 44px" }}
            onClick={() => navigate("/contact")}
          >
            Book a Free AI Call →
          </button>
        </Reveal>
      </div>
    </div>
  );
}
