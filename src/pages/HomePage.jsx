import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import Reveal from "../components/Reveal";
import Particles from "../components/Particles";
import CTABanner from "../components/CTabBanner";
import SvcCard from "../components/SvcCard";
import CSCard from "../components/CsCard";
import BlogCard from "../components/Blog";
import { useReveal } from "../hooks/useReveal";
import { SERVICES, CASE_STUDIES, BLOG_POSTS, VALUES } from "../data";

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <div>
      <Hero />

      {/* About */}
      <section className="py-[100px] px-10 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 min-[901px]:grid-cols-2 gap-[72px] items-center">
          <Reveal dir="l">
            <div className="text-gold font-display font-semibold text-[13px] tracking-[2px] mb-4">
              ABOUT BROWNI
            </div>
            <h2 className="text-[38px] font-extrabold leading-[1.2] tracking-[-1.5px] mb-6">
              Bridging the Gap Between AI and Your Business
            </h2>
            <p className="text-[16.5px] leading-[1.8] text-brown-light mb-4">
              Browni is an AI services agency founded to bridge the gap between
              cutting-edge artificial intelligence capabilities and the everyday
              operational needs of modern businesses.
            </p>
            <p className="text-[16.5px] leading-[1.8] text-brown-light mb-8">
              We specialize in delivering custom, done-for-you AI solutions that
              automate workflows, enhance customer communication, generate
              compelling content, and unlock new revenue channels.
            </p>
            <button className="btn-dark" onClick={() => navigate("/services")}>
              Explore Our Services →
            </button>
          </Reveal>
          <Reveal dir="r">
            <div
              className="rounded-[24px] p-10 relative overflow-hidden min-h-[340px]"
              style={{ background: "linear-gradient(135deg,#3B1F0E,#1A0A02)" }}
            >
              <Particles opacity={0.6} />
              <div className="relative z-[2]">
                {[
                  { n: "500+", l: "Integrations supported" },
                  { n: "24/7", l: "AI systems operational" },
                  { n: "10×", l: "Average productivity gain" },
                ].map((st, i) => (
                  <div
                    key={i}
                    className="bg-cream/[.07] rounded-xl px-5 py-4 mb-3 border border-cream/10 flex items-center gap-4"
                  >
                    <div className="font-display font-extrabold text-[30px] text-gold">
                      {st.n}
                    </div>
                    <div className="text-[14.5px] text-cream/[.68]">{st.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 px-10 bg-cream-warm">
        <div className="max-w-[1200px] mx-auto">
          <Reveal style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="text-gold font-display font-semibold text-[13px] tracking-[2px] mb-3">
              WHAT WE DO
            </div>
            <h2 className="text-[42px] font-extrabold tracking-[-1.5px]">
              AI Services Built for Results
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 min-[901px]:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => (
              <SvcCard key={s.id} s={s} delay={i * 75} />
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-[100px] px-10 max-w-[1200px] mx-auto">
        <Reveal style={{ textAlign: "center", marginBottom: 52 }}>
          <div className="text-gold font-display font-semibold text-[13px] tracking-[2px] mb-3">
            OUR PRINCIPLES
          </div>
          <h2 className="text-[42px] font-extrabold tracking-[-1.5px]">
            The Principles We Build On
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-[22px]">
          {VALUES.map((v, i) => (
            <ValueCard key={v.label} v={v} index={i} />
          ))}
        </div>
      </section>

      <CTABanner />

      {/* Case studies preview */}
      <section className="py-24 px-10 bg-cream-warm">
        <div className="max-w-[1200px] mx-auto">
          <Reveal
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 20,
              marginBottom: 48,
            }}
          >
            <div>
              <div className="text-gold font-display font-semibold text-[13px] tracking-[2px] mb-2">
                PROOF OF WORK
              </div>
              <h2 className="text-[40px] font-extrabold tracking-[-1.5px]">
                Real Results, Real Businesses
              </h2>
            </div>
            <button className="btn-dark" onClick={() => navigate("/case-studies")}>
              View All Case Studies →
            </button>
          </Reveal>
          <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs, i) => (
              <CSCard key={cs.company} cs={cs} delay={i * 110} />
            ))}
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="py-24 px-10 max-w-[1200px] mx-auto">
        <Reveal
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 20,
            marginBottom: 48,
          }}
        >
          <div>
            <div className="text-gold font-display font-semibold text-[13px] tracking-[2px] mb-2">
              FROM THE BLOG
            </div>
            <h2 className="text-[40px] font-extrabold tracking-[-1.5px]">
              AI Insights & Strategy
            </h2>
          </div>
          <button className="btn-dark" onClick={() => navigate("/blog")}>
            All Posts →
          </button>
        </Reveal>
        <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-6">
          {BLOG_POSTS.map((p, i) => (
            <BlogCard key={p.title} post={p} delay={i * 90} />
          ))}
        </div>
      </section>
    </div>
  );
}

function ValueCard({ v, index }) {
  const [ref, vis] = useReveal();
  return (
    <div
      ref={ref}
      className="bg-white rounded-2xl p-7 border border-brown-dark/[.08] cursor-pointer"
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .6s ease ${index * 90}ms, transform .6s ease ${index * 90}ms, box-shadow .25s ease`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 12px 28px rgba(0,0,0,0.09)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div className="c-icon text-[32px] mb-3 p-2 bg-[#FDF6EC] rounded-lg text-brown-dark">
        <div className="">{v.icon}</div>
      </div>
      <div className="font-display font-bold text-[12.5px] tracking-[1.5px] text-gold mb-2">
        {v.label}
      </div>
      <p className="text-[14.5px] text-brown-light leading-[1.65]">{v.desc}</p>
    </div>
  );
}
