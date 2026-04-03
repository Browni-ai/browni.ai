import { useState, useEffect } from "react";
import Particles from "../components/Particles";
import { COUNTRIES } from "../data";

function FormField({ label, val, set, type = "text", ph = "" }) {
  return (
    <div className="mb-[15px]">
      <label className="block text-[13px] font-semibold text-brown-dark mb-[6px]">
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          className="inp"
          rows={4}
          value={val}
          onChange={(e) => set(e.target.value)}
          placeholder={ph}
          style={{ resize: "vertical" }}
        />
      ) : type === "select" ? (
        <select
          className="inp"
          value={val}
          onChange={(e) => set(e.target.value)}
        >
          <option value="">Select Country</option>
          {COUNTRIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      ) : (
        <input
          className="inp"
          type={type}
          value={val}
          onChange={(e) => set(e.target.value)}
          placeholder={ph}
        />
      )}
    </div>
  );
}

function SuccessMessage({ emoji, title, sub }) {
  return (
    <div className="text-center py-12">
      <div className="text-[52px] mb-4">{emoji}</div>
      <h3 className="font-display text-[22px] font-extrabold mb-[10px]">
        {title}
      </h3>
      <p className="text-[15.5px] text-brown-light leading-[1.65]">{sub}</p>
    </div>
  );
}

function BookCallCard({ slideStyle }) {
  const [f, setF] = useState({
    name: "",
    phone: "",
    country: "",
    email: "",
    details: "",
  });
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiErr, setApiErr] = useState(false);
  const allFilled = Object.values(f).every((v) => v.trim() !== "");

  const fields = [
    { label: "Full Name", key: "name", ph: "Your full name" },
    { label: "Contact Number", key: "phone", ph: "+1 234 567 8900" },
    { label: "Country", key: "country", type: "select" },
    {
      label: "Email Address",
      key: "email",
      type: "email",
      ph: "you@company.com",
    },
    {
      label: "Details",
      key: "details",
      type: "textarea",
      ph: "Write any details you want AI to know before calling you!",
    },
  ];

  const handleSubmit = async () => {
    if (!allFilled) {
      setErr(true);
      return;
    }
    setErr(false);
    setApiErr(false);
    setLoading(true);
    try {
      await fetch(
        "https://browni.app.n8n.cloud/webhook/f1e6a154-69e8-4cf7-b84e-3ee845e835b8",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(f),
        },
      );
      setOk(true);
    } catch (e) {
      setApiErr(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="bg-white rounded-[22px] p-[38px]"
      style={{ boxShadow: "0 28px 64px rgba(0,0,0,.28)", ...slideStyle }}
    >
      <div className="mb-[26px]">
        <div className="text-[28px] text-brown-mid mb-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            data-lucide="phone"
            aria-hidden="true"
            class="lucide lucide-phone w-6 h-6 text-brown-800"
          >
            <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path>
          </svg>
        </div>
      </div>
      {/* ... header unchanged ... */}
      {ok ? (
        <SuccessMessage
          emoji="✅"
          title="You're booked!"
          sub="We'll reach out shortly to confirm your AI strategy call."
        />
      ) : (
        <>
          {fields.map((fi) => (
            <FormField
              key={fi.key}
              label={fi.label}
              type={fi.type || "text"}
              ph={fi.ph}
              val={f[fi.key]}
              set={(v) => setF((p) => ({ ...p, [fi.key]: v }))}
            />
          ))}
          {err && !allFilled && (
            <p className="text-red-500 text-[13px] mb-[8px]">
              Please fill in all fields before submitting.
            </p>
          )}
          {apiErr && (
            <p className="text-red-500 text-[13px] mb-[8px]">
              Something went wrong. Please try again.
            </p>
          )}
          <button
            className="btn-gold w-full mt-[6px] text-center rounded-3xl"
            style={{ padding: "15px", fontSize: 15.5 }}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Booking..." : "Book My AI Call"}
          </button>
        </>
      )}
    </div>
  );
}

function QueryCard({ slideStyle }) {
  const [f, setF] = useState({
    name: "",
    phone: "",
    country: "",
    email: "",
    query: "",
  });
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState(false);
  const allFilled = Object.values(f).every((v) => v.trim() !== "");

  const fields = [
    { label: "Full Name", key: "name", ph: "Your full name" },
    { label: "Contact Number", key: "phone", ph: "+1 234 567 8900" },
    { label: "Country", key: "country", type: "select" },
    {
      label: "Email Address",
      key: "email",
      type: "email",
      ph: "you@company.com",
    },
    {
      label: "Your Query",
      key: "query",
      type: "textarea",
      ph: "Tell us about your project or question...",
    },
  ];

  return (
    <div
      className="bg-white rounded-[22px] p-[38px]"
      style={{ boxShadow: "0 28px 64px rgba(0,0,0,.28)", ...slideStyle }}
    >
      <div className="mb-[26px]">
        <div className="text-[28px] mb-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="1" y="4" width="22" height="16" rx="2" />
            <polyline points="1,4 12,13 23,4" />
            <line x1="1" y1="20" x2="9" y2="13" />
            <line x1="23" y1="20" x2="15" y2="13" />
          </svg>
        </div>
        <h2 className="font-display text-[22px] font-extrabold mb-[5px]">
          Send Us a Query
        </h2>
        <p className="text-sm text-brown-light">
          Have a specific question? Drop us a message.
        </p>
      </div>
      {ok ? (
        <SuccessMessage
          emoji="🎉"
          title="Query received!"
          sub="Our team will get back to you within 24 hours."
        />
      ) : (
        <>
          {fields.map((fi) => (
            <FormField
              key={fi.key}
              label={fi.label}
              type={fi.type || "text"}
              ph={fi.ph}
              val={f[fi.key]}
              set={(v) => setF((p) => ({ ...p, [fi.key]: v }))}
            />
          ))}
          {err && !allFilled && (
            <p className="text-red-500 text-[13px] mb-[8px]">
              Please fill in all fields before submitting.
            </p>
          )}
          <button
            className="btn-dark w-full mt-[6px] text-center rounded-full"
            style={{ padding: "15px", fontSize: 15.5 }}
            onClick={() => {
              if (allFilled) {
                setOk(true);
                setErr(false);
              } else setErr(true);
            }}
          >
            Send Query
          </button>
        </>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [ph, setPh] = useState(0);

  useEffect(() => {
    const ts = [250, 700].map((d, i) => setTimeout(() => setPh(i + 1), d));
    return () => ts.forEach(clearTimeout);
  }, []);

  const slide = (side) => ({
    opacity: ph >= 2 ? 1 : 0,
    transform:
      ph >= 2
        ? "translateX(0)"
        : `translateX(${side === "l" ? "-60px" : "60px"})`,
    transition: "opacity .7s ease .1s, transform .7s ease .1s",
  });

  return (
    <div className="pt-[72px]">
      <div
        className="py-[72px] px-10 pb-[100px] relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg,#120602 0%,#3B1F0E 45%,#2A1207 100%)",
        }}
      >
        <Particles />

        {/* Header */}
        <div className="relative z-[2] text-center mb-[52px]">
          <h1
            className="font-display font-extrabold text-[52px] text-cream tracking-[-2px] mb-[14px] transition-[opacity,transform] duration-700"
            style={{
              opacity: ph >= 1 ? 1 : 0,
              transform: ph >= 1 ? "translateY(0)" : "translateY(-28px)",
            }}
          >
            Let's Talk AI
          </h1>
          <p
            className="text-[18.5px] max-w-[500px] mx-auto transition-opacity duration-700 delay-200"
            style={{
              color: "rgba(253,246,236,.7)",
              opacity: ph >= 1 ? 1 : 0,
            }}
          >
            Whether you're ready to automate or just exploring — we'd love to
            hear from you.
          </p>
        </div>

        {/* Forms grid */}
        <div className="max-w-[1080px] mx-auto grid grid-cols-1 min-[901px]:grid-cols-2 gap-[26px] relative z-[2]">
          <BookCallCard slideStyle={slide("l")} />
          <QueryCard slideStyle={slide("r")} />
        </div>
      </div>
    </div>
  );
}
