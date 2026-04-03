import { useNavigate } from "react-router-dom";
import { SERVICES } from "../data";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-brown-deep pt-16 px-10 pb-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 min-[901px]:[grid-template-columns:2fr_1fr_1fr_1fr] gap-11 mb-12">
          <div>
            <div className="font-display font-extrabold text-[28px] text-cream mb-[14px]">
              brow<span className="text-gold">ni</span>
              <span className="text-xs text-gold ml-[2px]">.ai</span>
            </div>
            <p className="text-sm text-cream/45 leading-[1.75] max-w-[270px]">
              AI-powered agency building custom automation, voice, and content systems for modern businesses.
            </p>
          </div>
          <div>
            <div className="font-display font-semibold text-xs text-gold tracking-[1.5px] mb-4">SERVICES</div>
            {SERVICES.slice(0, 4).map((s) => (
              <div key={s.id} onClick={() => navigate(`/services/${s.id}`)} className="text-[13.5px] text-cream/50 mb-[10px] cursor-pointer hover:text-cream/75 transition-colors">
                {s.name}
              </div>
            ))}
          </div>
          <div>
            <div className="font-display font-semibold text-xs text-gold tracking-[1.5px] mb-4">MORE</div>
            {SERVICES.slice(4).map((s) => (
              <div key={s.id} onClick={() => navigate(`/services/${s.id}`)} className="text-[13.5px] text-cream/50 mb-[10px] cursor-pointer hover:text-cream/75 transition-colors">
                {s.name}
              </div>
            ))}
          </div>
          <div>
            <div className="font-display font-semibold text-xs text-gold tracking-[1.5px] mb-4">COMPANY</div>
            {[["Case Studies", "/case-studies"], ["Blog", "/blog"], ["Contact", "/contact"]].map(([l, path]) => (
              <div key={path} onClick={() => navigate(path)} className="text-[13.5px] text-cream/50 mb-[10px] cursor-pointer hover:text-cream/75 transition-colors">
                {l}
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-cream/[.08] pt-6 flex justify-between items-center flex-wrap gap-3">
          <div className="text-[13px] text-cream/30">© 2025 Browni AI. All rights reserved.</div>
          <div className="text-[13px] text-cream/30">browni.ai</div>
        </div>
      </div>
    </footer>
  );
}
