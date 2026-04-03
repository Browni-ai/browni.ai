import { useState, useCallback } from "react";

import GlobalStyles from "./components/GlobalStyles";
import Cursor from "./components/Cursor";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import SvcDetailPage from "./pages/SvcDetailPage";
import CaseStudiesPage from "./pages/CaseStudiesPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [pg, setPg] = useState({ name: "home", params: {} });

  const nav = useCallback((name, params = {}) => {
    setPg({ name, params });
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 20);
  }, []);

  return (
    <div className="min-h-screen font-sans">
      <GlobalStyles />
      <Cursor />

      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}

      {loaded && (
        <>
          <Navbar nav={nav} page={pg.name} />

          {pg.name === "home" && <HomePage nav={nav} />}
          {pg.name === "services" && <ServicesPage nav={nav} />}
          {pg.name === "svc" && <SvcDetailPage id={pg.params.id} nav={nav} />}
          {pg.name === "case-studies" && <CaseStudiesPage nav={nav} />}
          {pg.name === "blog" && <BlogPage />}
          {pg.name === "contact" && <ContactPage />}

          <Footer nav={nav} />

          {/* Mobile sticky CTA */}
          <div className="fixed bottom-5 right-5" style={{ zIndex: 7000 }}>
            <button
              className="btn-gold p-3 rounded-xl"
              style={{
                boxShadow: "0 8px 28px rgba(200,134,10,.45)",
                fontSize: 14,
              }}
              onClick={() => nav("contact")}
            >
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
                data-lucide="message-circle"
                aria-hidden="true"
                class="lucide lucide-message-circle w-6 h-6 text-brown-800"
              >
                <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path>
              </svg>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
