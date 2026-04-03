import { useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useScrolled } from "../hooks/useScrolled";
import { SERVICES } from "../data";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const scrolled = useScrolled();
  const [drop, setDrop] = useState(false);
  const [mob, setMob] = useState(false);
  const timer = useRef(null);

  const enter = () => { clearTimeout(timer.current); setDrop(true); };
  const leave = () => { timer.current = setTimeout(() => setDrop(false), 180); };

  const tc = scrolled ? "#3B1F0E" : "#FDF6EC";

  const navItems = [
    { l: "Home",         path: "/" },
    { l: "Services",     path: "/services", drop: true },
    { l: "Case Studies", path: "/case-studies" },
    { l: "Blog",         path: "/blog" },
    { l: "Contact",      path: "/contact" },
  ];

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <nav
      className="fixed top-0 left-0 right-0 h-[72px] flex items-center justify-between px-3 md:px-10 transition-all duration-[400ms]"
      style={{
        zIndex: 8000,
        backdropFilter: scrolled ? "blur(14px)" : "none",
        background: scrolled ? "rgba(255,253,249,.93)" : "#291409",
        borderBottom: scrolled ? "1px solid rgba(59,31,14,.1)" : "1px solid transparent",
      }}
    >
      {/* Logo */}
      <div
        onClick={() => navigate("/")}
        className="font-display font-extrabold text-[26px] tracking-[-1px] select-none cursor-pointer transition-colors duration-200"
        style={{ color: scrolled ? "#3B1F0E" : "#FDF6EC" }}
      >
        brow<span className="text-gold">ni</span>
        <span className="text-[11px] text-gold ml-[3px] font-medium">.ai</span>
      </div>

      {/* Desktop nav */}
      <div className="hidden min-[901px]:flex items-center gap-[30px]">
        {navItems.map((item) => (
          <div
            key={item.path}
            className="relative"
            onMouseEnter={item.drop ? enter : undefined}
            onMouseLeave={item.drop ? leave : undefined}
          >
            <span
              onClick={() => { navigate(item.path); setDrop(false); }}
              className="font-sans font-medium text-[15px] flex items-center gap-[3px] pb-[2px] transition-colors duration-200 cursor-pointer"
              style={{
                color: tc,
                borderBottom: isActive(item.path) ? "2px solid #C8860A" : "2px solid transparent",
              }}
            >
              {item.l}
              {item.drop && <span className="text-[9px]">▾</span>}
            </span>

            {item.drop && (
              <div
                className={`mega ${drop ? "open" : ""}`}
                onMouseEnter={enter}
                onMouseLeave={leave}
              >
                {SERVICES.map((s) => (
                  <div
                    key={s.id}
                    className="dd-item"
                    onClick={() => { navigate(`/services/${s.id}`); setDrop(false); }}
                  >
                    <div className="text-[20px] mb-1">{s.icon}</div>
                    <div className="font-display font-semibold text-[12.5px] text-brown-dark mb-[3px]">{s.name}</div>
                    <div className="text-[11.5px] text-brown-light leading-[1.4]">{s.tagline}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button className="btn-gold px-3 py-2 rounded-3xl" onClick={() => navigate("/contact")}>Book an AI Call</button>
        {/* Hamburger */}
        <div
          className="flex min-[901px]:hidden flex-col gap-[5px] p-2 cursor-pointer"
          onClick={() => setMob((m) => !m)}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-[22px] h-[2px] rounded-[2px] transition-all duration-300"
              style={{ background: tc }}
            />
          ))}
        </div>
      </div>

      {/* Mobile dropdown */}
      {mob && (
        <div
          className="absolute top-[72px] left-0 right-0 bg-white border-b border-brown-dark/10 px-6 py-4 animate-fade-up"
          style={{ boxShadow: "0 12px 30px rgba(59,31,14,.12)", zIndex: 7999 }}
        >
          {navItems.map(({ l, path }) => (
            <div
              key={path}
              onClick={() => { navigate(path); setMob(false); }}
              className="py-3 border-b border-brown-dark/[.06] font-sans font-medium text-[15px] text-brown-dark capitalize cursor-pointer"
            >
              {l}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}
