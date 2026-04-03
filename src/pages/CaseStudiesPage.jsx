import { useNavigate } from "react-router-dom";
import Particles from "../components/Particles";
import Reveal from "../components/Reveal";
import CSCard from "../components/CsCard";
import { CASE_STUDIES } from "../data";

export default function CaseStudiesPage() {
  const navigate = useNavigate();
  return (
    <div className="pt-[72px]">
      <div
        className="py-[88px] px-10 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg,#1A0A02,#3B1F0E)" }}
      >
        <Particles />
        <div className="relative z-[2]">
          <h1 className="font-display font-extrabold text-[52px] text-cream tracking-[-2px] mb-4">Case Studies</h1>
          <p className="text-[18.5px] max-w-[500px] mx-auto" style={{ color: "rgba(253,246,236,.72)" }}>
            Real businesses. Real AI. Real results.
          </p>
        </div>
      </div>

      <section className="py-20 px-10 max-w-[1100px] mx-auto">
        <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-[26px]">
          {CASE_STUDIES.map((cs, i) => (
            <CSCard key={cs.company} cs={cs} delay={i * 110} />
          ))}
        </div>

        <Reveal style={{ marginTop: 60 }}>
          <div
            className="rounded-[24px] px-10 py-12 text-center"
            style={{ background: "linear-gradient(135deg,#3B1F0E,#1A0A02)" }}
          >
            <h2 className="font-display text-[32px] font-extrabold text-cream mb-[14px]">
              Want to be our next success story?
            </h2>
            <p className="text-[16.5px] mb-7" style={{ color: "rgba(253,246,236,.68)" }}>
              Book a free AI strategy call and let's find your highest-impact opportunity.
            </p>
            <button className="btn-gold" onClick={() => navigate("/contact")}>
              Book a Free AI Call
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
