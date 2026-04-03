import Particles from "../components/Particles";
import SvcCard from "../components/SvcCard";
import CTABanner from "../components/CTabBanner";
import { SERVICES } from "../data";

export default function ServicesPage({ nav }) {
  return (
    <div className="pt-[72px]">
      <div
        className="py-[90px] px-10 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg,#1A0A02,#3B1F0E)" }}
      >
        <Particles />
        <div className="relative z-[2]">
          <h1 className="font-display font-extrabold text-[52px] text-cream tracking-[-2px] mb-4">Our AI Services</h1>
          <p className="text-[18.5px] max-w-[520px] mx-auto" style={{ color: "rgba(253,246,236,.72)" }}>
            Eight specialised service lines, each built to deliver measurable business outcomes.
          </p>
        </div>
      </div>
      <section className="py-20 px-10 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 min-[901px]:grid-cols-4 gap-[22px]">
          {SERVICES.map((s, i) => <SvcCard key={s.id} s={s} delay={i * 75} nav={nav} />)}
        </div>
      </section>
      <CTABanner nav={nav} />
    </div>
  );
}
