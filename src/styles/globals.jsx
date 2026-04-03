const GlobalStyles = () => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:    #07070D;
      --bg2:   #0F0F1A;
      --bg3:   #13131F;
      --border: rgba(255,255,255,0.07);
      --teal:  #00C8B8;
      --teal-d: rgba(0,200,184,0.10);
      --teal-g: rgba(0,200,184,0.22);
      --violet: #7B61FF;
      --text:  #EDE9E0;
      --muted: #8A8796;
      --dim:   #4A4858;
      --fh: 'Syne', sans-serif;
      --fm: 'DM Mono', monospace;
      --fb: 'Inter', sans-serif;
    }

    html { scroll-behavior: smooth; }
    body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--fb);
      line-height: 1.6;
      overflow-x: hidden;
    }

    ::selection { background: var(--teal); color: #000; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-thumb { background: var(--teal); border-radius: 2px; }

    /* Grid background */
    .grid-bg {
      position: fixed; inset: 0; z-index: 0; pointer-events: none;
      background-image:
        linear-gradient(rgba(0,200,184,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,200,184,0.025) 1px, transparent 1px);
      background-size: 64px 64px;
    }

    /* Animations */
    @keyframes fadeUp  { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn  { from { opacity: 0; } to { opacity: 1; } }
    @keyframes float   { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

    .fu { animation: fadeUp 0.65s ease both; }
    .fi { animation: fadeIn 0.5s  ease both; }
    .fl { animation: float  4s ease-in-out infinite; }
    .d1 { animation-delay: .1s; } .d2 { animation-delay: .2s; }
    .d3 { animation-delay: .3s; } .d4 { animation-delay: .4s; }
    .d5 { animation-delay: .5s; } .d6 { animation-delay: .6s; }

    /* Scroll reveal */
    .reveal { opacity: 0; transform: translateY(18px); transition: opacity .6s ease, transform .6s ease; }
    .reveal.vis { opacity: 1; transform: translateY(0); }

    /* Typography */
    .h1 { font-family: var(--fh); font-size: clamp(2.2rem, 5vw, 4rem);   font-weight: 800; line-height: 1.1;  letter-spacing: -.025em; }
    .h2 { font-family: var(--fh); font-size: clamp(1.6rem, 3vw, 2.6rem); font-weight: 700; line-height: 1.15; letter-spacing: -.015em; }
    .h3 { font-family: var(--fh); font-size: clamp(1.1rem, 2vw, 1.4rem); font-weight: 600; line-height: 1.3; }

    /* Gradient text */
    .grad {
      background: linear-gradient(120deg, var(--teal), var(--violet));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }

    /* Buttons */
    .btn-p {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--teal); color: #000;
      font-family: var(--fh); font-weight: 700; font-size: 13.5px; letter-spacing: .01em;
      padding: 12px 24px; border-radius: 8px; border: none; cursor: pointer;
      transition: all .22s; text-decoration: none; white-space: nowrap;
    }
    .btn-p:hover { background: #00DED0; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,200,184,.3); }

    .btn-g {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: var(--text);
      font-family: var(--fh); font-weight: 600; font-size: 13.5px;
      padding: 11px 22px; border-radius: 8px; border: 1px solid var(--border);
      cursor: pointer; transition: all .22s; text-decoration: none; white-space: nowrap;
    }
    .btn-g:hover { border-color: rgba(0,200,184,.4); color: var(--teal); background: var(--teal-d); }

    /* Cards */
    .card {
      background: var(--bg2); border: 1px solid var(--border); border-radius: 12px;
      transition: border-color .3s, transform .3s, box-shadow .3s;
    }
    .card:hover { border-color: rgba(0,200,184,.28); transform: translateY(-3px); box-shadow: 0 12px 40px rgba(0,200,184,.07); }

    /* Highlight card */
    .hcard {
      background: linear-gradient(135deg, rgba(0,200,184,.05), rgba(123,97,255,.04));
      border: 1px solid rgba(0,200,184,.18); border-radius: 14px;
    }

    /* Atoms */
    .tag {
      display: inline-block; background: var(--teal-d); color: var(--teal);
      font-family: var(--fm); font-size: 11px; letter-spacing: .12em; text-transform: uppercase;
      padding: 4px 10px; border-radius: 4px; border: 1px solid rgba(0,200,184,.18);
    }
    .label {
      font-family: var(--fm); font-size: 11px; letter-spacing: .18em; text-transform: uppercase;
      color: var(--teal); display: flex; align-items: center; gap: 10px;
    }
    .label::before { content: ''; display: inline-block; width: 20px; height: 1px; background: var(--teal); }

    .pill {
      display: inline-flex; align-items: center; gap: 7px;
      background: var(--bg3); border: 1px solid var(--border); border-radius: 6px;
      font-size: 13px; color: var(--muted); padding: 6px 12px;
    }
    .pill::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: var(--teal); flex-shrink: 0; }

    .dot { display: flex; align-items: flex-start; gap: 12px; color: var(--muted); font-size: 14.5px; line-height: 1.6; }
    .dot::before { content: ''; flex-shrink: 0; width: 6px; height: 6px; border-radius: 50%; background: var(--teal); margin-top: 8px; }

    .icon-box {
      width: 46px; height: 46px; background: var(--teal-d);
      border: 1px solid rgba(0,200,184,.2); border-radius: 10px;
      display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0;
    }
    .snum {
      font-family: var(--fm); font-size: 11px; color: var(--teal);
      background: var(--teal-d); border: 1px solid rgba(0,200,184,.2); border-radius: 50%;
      width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .divider { height: 1px; background: linear-gradient(90deg, transparent, var(--border) 30%, var(--border) 70%, transparent); }

    /* Glow orb */
    .glow { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(100px); }

    /* Layout */
    .container { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
    .page { padding-top: 80px; min-height: 100vh; position: relative; z-index: 1; }

    /* Nav */
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      background: rgba(7,7,13,.88); border-bottom: 1px solid var(--border);
    }

    /* Footer */
    footer { background: var(--bg2); border-top: 1px solid var(--border); }

    /* FAQ */
    .faq-item { border-bottom: 1px solid var(--border); padding: 18px 0; cursor: pointer; }
    .faq-q {
      font-family: var(--fh); font-size: 15.5px; font-weight: 600;
      display: flex; justify-content: space-between; align-items: center; gap: 16px;
    }

    /* Form */
    .form-input {
      background: var(--bg3); border: 1px solid var(--border); border-radius: 8px;
      color: var(--text); font-family: var(--fb); font-size: 14px;
      padding: 12px 16px; outline: none; width: 100%; transition: border-color .25s;
    }
    .form-input:focus { border-color: rgba(0,200,184,.45); }
    .form-input::placeholder { color: var(--dim); }
    textarea.form-input { resize: vertical; min-height: 120px; }

    /* Responsive */
    @media (max-width: 768px) {
      .hm { display: none !important; }
      .grid2 { grid-template-columns: 1fr !important; }
      .grid3 { grid-template-columns: 1fr !important; }
    }
  `}</style>
);

export default GlobalStyles;
