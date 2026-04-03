import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Particles from "../components/Particles";
import Typer from "../components/Typer";

// ── Voice Widget HTML — browni.ai theme, auto-starts on load ───────────────
const VOICE_WIDGET_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AI Assistant</title>
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:           #120602;
    --surface:      #1e0e05;
    --surface2:     #2a1207;
    --border:       rgba(200,134,10,0.18);
    --accent:       #C8860A;
    --accent2:      #D4A017;
    --accent-glow:  rgba(200,134,10,0.28);
    --text:         #FDF6EC;
    --text-muted:   rgba(253,246,236,0.48);
    --green:        #7fc97f;
    --red:          #f87171;
    --radius:       20px;
  }

  body {
    background: linear-gradient(135deg,#120602 0%,#2a1207 60%,#1e0e05 100%);
    font-family: 'Sora', sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 0;
  }

  .widget {
    width: 100%;
    max-width: 380px;
    background: rgba(30,14,5,0.95);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    position: relative;
  }

  .widget::before {
    content: '';
    position: absolute;
    top: -60px; left: 50%; transform: translateX(-50%);
    width: 240px; height: 180px;
    background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
    pointer-events: none;
  }

  /* ── Header ── */
  .header {
    padding: 22px 22px 0;
    display: flex; align-items: center; gap: 14px;
    position: relative;
  }

  .agent-avatar {
    width: 44px; height: 44px; border-radius: 14px;
    background: linear-gradient(135deg, #C8860A, #7a4a05);
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; flex-shrink: 0;
    box-shadow: 0 4px 16px rgba(200,134,10,0.45);
    border: 1px solid rgba(200,134,10,0.35);
  }

  .agent-info { flex: 1; min-width: 0; }
  .agent-name {
    font-size: 14px; font-weight: 700; color: var(--text);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    letter-spacing: -0.2px;
  }
  .agent-role { font-size: 11px; color: var(--text-muted); margin-top: 2px; letter-spacing: 0.04em; }

  .status-pill {
    display: flex; align-items: center; gap: 6px;
    background: rgba(200,134,10,0.1);
    border: 1px solid rgba(200,134,10,0.2);
    border-radius: 20px; padding: 4px 10px; flex-shrink: 0;
  }
  .status-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: var(--text-muted);
    transition: background 0.3s, box-shadow 0.3s;
  }
  .status-dot.connecting { background: var(--accent); animation: blink 1s infinite; }
  .status-dot.connected  { background: var(--green); box-shadow: 0 0 8px var(--green); }
  .status-dot.error      { background: var(--red); }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
  .status-label { font-size: 10px; font-weight: 700; color: var(--text-muted); letter-spacing: 0.06em; }

  /* ── Orb ── */
  .visualizer-wrap {
    padding: 32px 22px 10px;
    display: flex; flex-direction: column;
    align-items: center; gap: 28px;
  }

  .orb-container {
    position: relative; width: 128px; height: 128px;
    display: flex; align-items: center; justify-content: center;
  }

  .orb-ring {
    position: absolute; border-radius: 50%;
    border: 1px solid var(--accent); opacity: 0;
  }
  .orb-ring:nth-child(1) { width: 128px; height: 128px; }
  .orb-ring:nth-child(2) { width: 156px; height: 156px; }
  .orb-ring:nth-child(3) { width: 184px; height: 184px; }

  @keyframes ripple {
    0%   { transform: scale(0.85); opacity: 0.55; }
    100% { transform: scale(1.15); opacity: 0; }
  }
  .speaking .orb-ring:nth-child(1) { animation: ripple 1.4s ease-out infinite; }
  .speaking .orb-ring:nth-child(2) { animation: ripple 1.4s ease-out 0.35s infinite; }
  .speaking .orb-ring:nth-child(3) { animation: ripple 1.4s ease-out 0.7s infinite; }

  .orb {
    width: 86px; height: 86px; border-radius: 50%;
    background: radial-gradient(circle at 34% 32%, #f0b84a, #C8860A 46%, #6b3e04);
    box-shadow: 0 0 36px var(--accent-glow), inset 0 1px 1px rgba(255,255,255,0.18);
    transition: transform 0.2s, box-shadow 0.3s;
    position: relative; overflow: hidden;
  }
  .orb::after {
    content: '';
    position: absolute; top: 11%; left: 18%;
    width: 36%; height: 26%;
    background: rgba(255,255,255,0.22);
    border-radius: 50%; filter: blur(4px);
  }
  .speaking .orb {
    animation: pulse-orb 0.85s ease-in-out infinite alternate;
    box-shadow: 0 0 60px var(--accent-glow), inset 0 1px 1px rgba(255,255,255,0.18);
  }
  @keyframes pulse-orb { from{transform:scale(1)} to{transform:scale(1.08)} }

  .bars {
    display: flex; gap: 3px; align-items: center;
    position: absolute; bottom: -26px; left: 50%; transform: translateX(-50%);
  }
  .bar { width: 3px; background: var(--accent2); border-radius: 2px; height: 6px; opacity: 0; }
  .listening .bar { opacity: 1; }
  .listening .bar:nth-child(1) { animation: bd 0.8s ease-in-out infinite; }
  .listening .bar:nth-child(2) { animation: bd 0.8s ease-in-out 0.1s infinite; }
  .listening .bar:nth-child(3) { animation: bd 0.8s ease-in-out 0.2s infinite; }
  .listening .bar:nth-child(4) { animation: bd 0.8s ease-in-out 0.1s infinite; }
  .listening .bar:nth-child(5) { animation: bd 0.8s ease-in-out infinite; }
  @keyframes bd { 0%,100%{height:4px} 50%{height:18px} }

  .status-text {
    font-size: 12px; color: var(--text-muted);
    text-align: center; min-height: 18px; letter-spacing: 0.04em;
  }

  /* ── Transcript ── */
  .transcript-wrap {
    margin: 0 22px;
    background: rgba(42,18,7,0.7);
    border: 1px solid var(--border);
    border-radius: 14px; height: 118px; overflow-y: auto;
    padding: 12px 14px; scroll-behavior: smooth;
  }
  .transcript-wrap::-webkit-scrollbar { width: 3px; }
  .transcript-wrap::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }
  .transcript-empty {
    height: 100%; display: flex; align-items: center; justify-content: center;
    color: var(--text-muted); font-size: 11.5px; font-style: italic; text-align: center;
  }
  .msg { display: flex; gap: 8px; margin-bottom: 9px; animation: msg-in 0.2s ease; }
  @keyframes msg-in { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:none} }
  .msg-label {
    font-size: 9.5px; padding: 2px 7px; border-radius: 5px;
    height: fit-content; flex-shrink: 0; margin-top: 1px;
    font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
  }
  .msg.agent .msg-label { background: rgba(200,134,10,0.2); color: var(--accent2); }
  .msg.user  .msg-label { background: rgba(253,246,236,0.1); color: rgba(253,246,236,0.6); }
  .msg-text { font-size: 11.5px; color: var(--text); line-height: 1.55; }

  /* ── Controls ── */
  .controls {
    padding: 16px 22px 22px;
    display: none; gap: 10px;
  }
  .widget.ready .controls { display: flex; }

  .btn-end {
    flex: 1; height: 50px;
    border: 1px solid rgba(248,113,113,0.3); border-radius: 14px;
    background: rgba(248,113,113,0.1); color: var(--red);
    font-family: 'Sora', sans-serif; font-size: 13.5px; font-weight: 700;
    cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
    transition: all 0.2s;
  }
  .btn-end:hover { background: rgba(248,113,113,0.2); border-color: rgba(248,113,113,0.5); }

  .btn-mute {
    width: 50px; height: 50px; flex: none;
    background: rgba(200,134,10,0.1);
    border: 1px solid var(--border); border-radius: 14px;
    color: var(--text-muted); cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s; font-size: 17px;
  }
  .btn-mute:hover { border-color: var(--accent); color: var(--accent2); background: rgba(200,134,10,0.15); }
  .btn-mute.muted { background: rgba(248,113,113,0.1); border-color: rgba(248,113,113,0.3); color: var(--red); }

  /* connecting spinner */
  .connecting-state {
    padding: 18px 22px 22px;
    display: flex; align-items: center; justify-content: center; gap: 10px;
    color: var(--text-muted); font-size: 13px;
  }
  .widget.ready .connecting-state { display: none; }
  .spinner {
    width: 18px; height: 18px; border-radius: 50%;
    border: 2px solid rgba(200,134,10,0.25);
    border-top-color: var(--accent);
    animation: spin 0.75s linear infinite;
  }
  @keyframes spin { to{transform:rotate(360deg)} }

  /* ── Footer ── */
  .footer {
    padding: 0 22px 16px;
    display: flex; align-items: center; justify-content: center; gap: 5px;
  }
  .footer span { font-size: 10.5px; color: var(--text-muted); }
  .footer a { color: var(--accent2); text-decoration: none; font-size: 10.5px; font-weight: 600; }
  .footer a:hover { text-decoration: underline; }
</style>
</head>
<body>
<div class="widget" id="widget">

  <div class="header">
    <div class="agent-avatar">🤖</div>
    <div class="agent-info">
      <div class="agent-name">Browni AI Assistant</div>
      <div class="agent-role">voice · conversational ai</div>
    </div>
    <div class="status-pill">
      <div class="status-dot connecting" id="statusDot"></div>
      <span class="status-label" id="statusLabel">CONNECTING</span>
    </div>
  </div>

  <div class="visualizer-wrap">
    <div class="orb-container" id="orbWrap">
      <div class="orb-ring"></div>
      <div class="orb-ring"></div>
      <div class="orb-ring"></div>
      <div class="orb"></div>
      <div class="bars">
        <div class="bar"></div><div class="bar"></div><div class="bar"></div>
        <div class="bar"></div><div class="bar"></div>
      </div>
    </div>
    <div class="status-text" id="statusText">Connecting to AI Assistant…</div>
  </div>

  <div class="transcript-wrap" id="transcript">
    <div class="transcript-empty" id="transcriptEmpty">Your conversation will appear here…</div>
  </div>

  <div class="connecting-state">
    <div class="spinner"></div>
    <span>Starting your AI call…</span>
  </div>

  <div class="controls">
    <button class="btn-end" id="btnEnd" onclick="endCall()">
      <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.92 16.92c-.78.78-1.78 1.08-2.81.7a19.5 19.5 0 01-8.72-8.72 2 2 0 01.7-2.81L8.37 4.8a2 2 0 00.45-2.11 14.06 14.06 0 01-.7-2.81A2 2 0 006.18 0h-3a2 2 0 00-2 2.22c.3 2.65 1.3 5.18 2.85 7.38a22 22 0 0010.37 8.37c2.2.85 4.73 1.05 7.38.85A2 2 0 0024 16.92v-3a2 2 0 00-1.72-2 14.06 14.06 0 01-2.81-.7 2 2 0 00-2.11.45l-1.08 1.08z"/>
        <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" stroke-width="2.5"/>
      </svg>
      End Call
    </button>
    <button class="btn-mute" id="btnMute" onclick="toggleMute()" title="Mute / Unmute">🎤</button>
  </div>
</div>

<script type="module">
import { Conversation } from 'https://cdn.jsdelivr.net/npm/@11labs/client@latest/+esm';

const AGENT_ID = 'agent_6101kmpyz3pgfsn801ptw6gfphwj';

const widget          = document.getElementById('widget');
const statusDot       = document.getElementById('statusDot');
const statusLabel     = document.getElementById('statusLabel');
const statusText      = document.getElementById('statusText');
const transcript      = document.getElementById('transcript');
const transcriptEmpty = document.getElementById('transcriptEmpty');
const btnMute         = document.getElementById('btnMute');
const orbWrap         = document.getElementById('orbWrap');

let conversation = null;
let isMuted      = false;

function setStatus(text) { statusText.textContent = text; }

function setConnected() {
  statusDot.className = 'status-dot connected';
  statusLabel.textContent = 'LIVE';
  widget.classList.add('ready');
}

function setMode(mode) {
  orbWrap.classList.remove('speaking', 'listening');
  if (mode === 'speaking') {
    orbWrap.classList.add('speaking');
    setStatus('AI is speaking…');
  } else if (mode === 'listening') {
    orbWrap.classList.add('listening');
    setStatus('Listening — say something…');
  }
}

function addMessage(role, text) {
  const empty = document.getElementById('transcriptEmpty');
  if (empty) empty.remove();
  const msg = document.createElement('div');
  msg.className = 'msg ' + role;
  msg.innerHTML =
    '<span class="msg-label">' + (role === 'agent' ? 'AI' : 'You') + '</span>' +
    '<span class="msg-text">' + text + '</span>';
  transcript.appendChild(msg);
  transcript.scrollTop = transcript.scrollHeight;
}

async function startCall() {
  try {
    setStatus('Requesting microphone…');
    await navigator.mediaDevices.getUserMedia({ audio: true });
    setStatus('Connecting to AI…');

    conversation = await Conversation.startSession({
      agentId: AGENT_ID,
      onConnect:    ()         => { setConnected(); setMode('listening'); },
      onDisconnect: ()         => {
        orbWrap.classList.remove('speaking','listening');
        statusDot.className = 'status-dot';
        statusLabel.textContent = 'ENDED';
        setStatus('Call ended.');
        widget.classList.remove('ready');
        conversation = null;
      },
      onError: (err) => {
        console.error(err);
        statusDot.className = 'status-dot error';
        statusLabel.textContent = 'ERROR';
        setStatus('Error: ' + (err.message || 'Connection failed'));
        widget.classList.remove('ready');
        conversation = null;
      },
      onModeChange: ({ mode })         => setMode(mode),
      onMessage:    ({ message, source }) => { if (message) addMessage(source, message); },
    });
  } catch (err) {
    console.error(err);
    statusDot.className = 'status-dot error';
    statusLabel.textContent = 'ERROR';
    setStatus(err.name === 'NotAllowedError'
      ? 'Microphone permission denied'
      : 'Failed to connect: ' + err.message);
  }
}

async function endCall() {
  if (!conversation) return;
  setStatus('Ending call…');
  await conversation.endSession();
}

function toggleMute() {
  if (!conversation) return;
  isMuted = !isMuted;
  conversation.setMuted(isMuted);
  btnMute.textContent = isMuted ? '🔇' : '🎤';
  btnMute.classList.toggle('muted', isMuted);
  setStatus(isMuted ? 'Microphone muted' : 'Microphone active');
}

window.endCall    = endCall;
window.toggleMute = toggleMute;

// Auto-start immediately when iframe loads
startCall();
</script>
</body>
</html>`;

// ── Modal ──────────────────────────────────────────────────────────────────
function VoiceCallModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 flex items-center justify-center p-5 animate-modal-bg-in"
      style={{
        zIndex: 1000,
        background: "rgba(8,3,1,0.85)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}
    >
      {/* warm ambient glow */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(200,134,10,0.1) 0%, transparent 70%)" }}
      />

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[410px] rounded-[24px] overflow-hidden animate-modal-in"
        style={{ boxShadow: "0 40px 100px rgba(0,0,0,0.8), 0 0 0 1px rgba(200,134,10,0.18)" }}
      >
        {/* close button */}
        <button
          onClick={onClose}
          title="Close"
          className="absolute top-4 right-4 z-[20] w-[30px] h-[30px] rounded-lg flex items-center justify-center text-[14px] transition-all duration-200"
          style={{
            border: "1px solid rgba(200,134,10,0.25)",
            background: "rgba(200,134,10,0.12)",
            color: "rgba(253,246,236,0.55)",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(200,134,10,0.25)";
            e.currentTarget.style.color = "#FDF6EC";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(200,134,10,0.12)";
            e.currentTarget.style.color = "rgba(253,246,236,0.55)";
          }}
        >
          ✕
        </button>

        <iframe
          srcDoc={VOICE_WIDGET_HTML}
          title="Browni AI Assistant"
          allow="microphone"
          className="w-full h-[530px] border-none block rounded-[24px]"
        />
      </div>
    </div>
  );
}

// ── Hero ───────────────────────────────────────────────────────────────────
export default function Hero() {
  const navigate = useNavigate();
  const [ph, setPh] = useState(0);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const ts = [400, 900, 1400, 2200, 2900].map((d, i) => setTimeout(() => setPh(i + 1), d));
    return () => ts.forEach(clearTimeout);
  }, []);

  const fade = (n, extra = {}) => ({
    opacity: ph >= n ? 1 : 0,
    transform: ph >= n ? "translateY(0)" : "translateY(24px)",
    transition: "opacity .65s ease, transform .65s ease",
    ...extra,
  });

  return (
    <>
      <div
        className="min-h-screen relative flex items-center justify-center overflow-hidden px-6"
        style={{ background: "linear-gradient(135deg,#120602 0%,#3B1F0E 40%,#2A1207 100%)" }}
      >
        <Particles />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 28% 65%,rgba(200,134,10,.07) 0%,transparent 60%)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 75% 25%,rgba(74,44,23,.45) 0%,transparent 55%)" }}
        />

        <div className="relative z-[2] text-center max-w-[840px]">
          {/* Tag */}
          <div
            className="inline-flex items-center gap-[9px] rounded-full px-[22px] py-2 mb-3 md:mb-6"
            style={{
              background: "rgba(200,134,10,.14)",
              border: "1px solid rgba(200,134,10,.3)",
              ...fade(1),
            }}
          >
            <span
              className="w-[7px] h-[7px] rounded-full bg-gold inline-block animate-pulse2"
            />
            <span className="font-display font-semibold text-[13px] text-gold-light tracking-[1px]">
              AI-Powered. Business-Ready.
            </span>
          </div>

          {/* Headline */}
          <h1
            className="hero-h1 font-display font-extrabold text-[68px] leading-[1.08] text-cream tracking-[-2.5px] mb-3 md:mb-6 max-[900px]:text-[36px]"
            style={{ ...fade(2), transition: "opacity .8s ease" }}
          >
            {ph >= 2 && <Typer text="Your Business. Supercharged by AI." speed={46} />}
          </h1>

          {/* Subheading */}
          <p
            className="text-base md:text-lg leading-[1.75] max-w-[600px] mx-auto mb-[44px]"
            style={{ color: "rgba(253,246,236,.72)", ...fade(3) }}
          >
            Browni builds custom AI systems that automate your workflows, power your communications, and generate content — so your team focuses on growth.
          </p>

          {/* CTAs */}
          <div className="flex gap-4 justify-center flex-wrap" style={fade(4)}>
            <button className="btn-gold px-3 py-2 rounded-3xl" style={{ fontSize: 16 }} onClick={() => setShowModal(true)}>
              Talk to AI Assistant
            </button>
            <button className="btn-outline" style={{ fontSize: 16 }} onClick={() => navigate("/services")}>
              Explore Our Services
            </button>
          </div>

          {/* Tags */}
          <div className="mt-[58px] flex justify-center gap-2 flex-wrap" style={fade(5)}>
            {["Workflow Automation", "AI Calling", "Chatbots", "Content AI", "Video AI"].map((l) => (
              <span
                key={l}
                className="rounded-full px-4 py-[6px] text-[12.5px] font-medium"
                style={{
                  background: "rgba(253,246,236,.07)",
                  border: "1px solid rgba(253,246,236,.14)",
                  color: "rgba(253,246,236,.62)",
                }}
              >
                {l}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-[30px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-[6px] animate-float opacity-45">
          <span className="text-[10px] tracking-[2.5px]" style={{ color: "rgba(253,246,236,.5)" }}>SCROLL</span>
          <div
            className="w-px h-9"
            style={{ background: "linear-gradient(to bottom,rgba(200,134,10,.7),transparent)" }}
          />
        </div>
      </div>

      {showModal && <VoiceCallModal onClose={() => setShowModal(false)} />}
    </>
  );
}
