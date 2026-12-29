// Branch Selector - AB Fitness multi-branch landing
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Dumbbell } from "lucide-react";
import logoImg from "@/imports/image-10.png";
import GymStatusBadge from "@/components/GymStatusBadge";
import FreeTrialModal from "@/components/FreeTrialModal";
import GoogleReviewsBadge from "@/components/GoogleReviewsBadge";

const THEME = {
  bg: "#080808",
  cardBg: "#ffffff",
  cardText: "#0d0d0d",
  cardMuted: "#555555",
  cardBorder: "rgba(0,0,0,0.08)",
  orange: "#ff4800",
  orangeDark: "#d93c08",
  cyan: "#007aaa",
  heroText: "#ffffff",
  heroMuted: "rgba(255,255,255,0.76)",
};

const useC = () => THEME;

function Logo({ size = 40 }: { size?: number }) {
  return (
    <img
      src={logoImg}
      alt="AB Fitness"
      style={{ width: size, height: size, objectFit: "cover", borderRadius: "50%" }}
    />
  );
}

const IK = "ab-intro-played";

// ─── CINEMATIC INTRO ──────────────────────────────────────────────────────────
// Timing constants (ms) — easy to tune
const INTRO_TIMING = {
  logoDelay: 100, // logo starts falling
  nameDelay: 900, // name rises after logo lands
  subDelay: 1100, // "MANGALORE" sub label
  quoteDelay: 1300, // tagline
  progressDelay: 1550, // progress bar
  exitStart: 3000, // overlay starts leaving
  unmount: 3700, // fully gone
} as const;

function CinematicIntro({ onDone }: { onDone: () => void }) {
  const c = useC();
  const [logoIn, setLogoIn] = useState(false);
  const [glowActive, setGlowActive] = useState(false);
  const [nameIn, setNameIn] = useState(false);
  const [subIn, setSubIn] = useState(false);
  const [quoteIn, setQuoteIn] = useState(false);
  const [progressIn, setProgressIn] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t0 = setTimeout(() => setLogoIn(true), INTRO_TIMING.logoDelay);
    const t1 = setTimeout(() => setGlowActive(true), INTRO_TIMING.logoDelay + 950);
    const t2 = setTimeout(() => setNameIn(true), INTRO_TIMING.nameDelay);
    const t3 = setTimeout(() => setSubIn(true), INTRO_TIMING.subDelay);
    const t4 = setTimeout(() => setQuoteIn(true), INTRO_TIMING.quoteDelay);
    const t5 = setTimeout(() => setProgressIn(true), INTRO_TIMING.progressDelay);
    const t6 = setTimeout(() => setExiting(true), INTRO_TIMING.exitStart);
    const t7 = setTimeout(() => {
      try {
        sessionStorage.setItem(IK, "1");
      } catch {}
      onDone();
    }, INTRO_TIMING.unmount);
    return () => [t0, t1, t2, t3, t4, t5, t6, t7].forEach(clearTimeout);
  }, [onDone]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden${exiting ? " intro-overlay-exit" : ""}`}
      style={{ background: "#080808" }}
    >
      {/* Ambient radial */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 50% 50%, ${c.orange}12 0%, transparent 70%)`,
        }}
      />
      {/* Scanline texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* Content */}
      <div
        className={`flex flex-col items-center select-none${exiting ? " intro-content-exit" : ""}`}
      >
        {/* ── LOGO DROP ── */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            className={`opacity-0${logoIn ? " intro-logo-in" : ""}`}
            style={{ position: "relative", zIndex: 1 }}
          >
            <div className={glowActive ? "intro-logo-glow" : ""} style={{ borderRadius: "50%" }}>
              <img
                src={logoImg}
                alt="AB Fitness Hub"
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: "50%",
                  objectFit: "cover",
                  display: "block",
                  boxShadow: `0 0 0 2px ${c.orange}99, 0 0 36px ${c.orange}44`,
                }}
              />
            </div>
          </div>

          {/* Shadow squish on floor */}
          <div
            className={`opacity-0${logoIn ? " intro-shadow-in" : ""}`}
            style={{
              width: 72,
              height: 10,
              borderRadius: "50%",
              background: `radial-gradient(ellipse, ${c.orange}55 0%, transparent 75%)`,
              marginTop: 6,
              filter: "blur(4px)",
            }}
          />
        </div>

        {/* ── NAME — slides up after logo lands ── */}
        <div
          className={`opacity-0${nameIn ? " intro-name-in" : ""}`}
          style={{ marginTop: 18, textAlign: "center" }}
        >
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "clamp(1.4rem, 4vw, 1.9rem)",
              fontWeight: 900,
              letterSpacing: "0.3em",
              color: "#ffffff",
              textTransform: "uppercase",
              lineHeight: 1,
            }}
          >
            AB FITNESS HUB
          </div>
        </div>

        {/* ── SUB LABEL ── */}
        <div
          className={`opacity-0${subIn ? " intro-sub-in" : ""}`}
          style={{ marginTop: 6, textAlign: "center" }}
        >
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.5em",
              color: c.orange,
              textTransform: "uppercase",
            }}
          >
            MANGALORE
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div
          className={`opacity-0${quoteIn ? " intro-quote-in" : ""}`}
          style={{ width: 32, height: 1, background: `${c.orange}66`, margin: "20px 0 14px" }}
        />

        {/* ── TAGLINE ── */}
        <div
          className={`opacity-0 px-6${quoteIn ? " intro-quote-in" : ""}`}
          style={{ animationDelay: "0.08s" }}
        >
          <p
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "clamp(0.78rem, 2.2vw, 1rem)",
              fontWeight: 700,
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.38)",
              textTransform: "uppercase",
              textAlign: "center",
              lineHeight: 1.6,
            }}
          >
            DISCIPLINE&nbsp;&nbsp;&middot;&nbsp;&nbsp;STRENGTH&nbsp;&nbsp;&middot;&nbsp;&nbsp;CONSISTENCY
          </p>
        </div>

        {/* ── PROGRESS BAR ── */}
        <div
          className={`mt-8 opacity-0${progressIn ? " intro-quote-in" : ""}`}
          style={{
            width: "clamp(100px, 20vw, 140px)",
            height: 1.5,
            background: "rgba(255,255,255,0.08)",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <div
            className={progressIn ? "intro-progress-fill" : ""}
            style={{
              width: "100%",
              height: "100%",
              background: `linear-gradient(90deg, ${c.orange}, #ff8c00)`,
              borderRadius: 2,
              transform: "scaleX(0)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
// ────────────────────────────────────────────────────────────────────────────

function BranchCard({
  name,
  location,
  desc,
  href,
  accent,
  badge,
}: {
  name: string;
  location: string;
  desc: string;
  href: string;
  accent: string;
  badge?: string;
}) {
  const c = useC();
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(href)}
      className="group relative rounded-[28px] overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02]"
      style={{
        background: "#ffffff",
        border: "1px solid rgba(255,255,255,0.9)",
        boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
      }}
    >
      <div className="h-1.5 w-full" style={{ background: accent }} />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${accent}16 0%, transparent 60%)`,
        }}
      />
      {badge && (
        <div
          className="absolute top-5 right-5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest"
          style={{ background: `${accent}18`, color: accent, border: `1px solid ${accent}44` }}
        >
          {badge}
        </div>
      )}
      <div className="p-8 sm:p-10 relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <div
            className="w-16 h-16 rounded-[20px] flex items-center justify-center transition-transform group-hover:scale-110"
            style={{ background: `${accent}14` }}
          >
            <Logo size={36} />
          </div>
          <div>
            <h2
              className="font-black text-[28px] sm:text-[36px] uppercase leading-none"
              style={{ fontFamily: "Barlow Condensed, sans-serif", color: c.cardText }}
            >
              {name}
            </h2>
            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
              <div
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest"
                style={{ color: accent }}
              >
                <MapPin size={11} /> {location}
              </div>
              <span className="opacity-30" style={{ color: c.cardMuted }}>
                •
              </span>
              <GymStatusBadge
                branch={name.toLowerCase() === "kavoor" ? "kavoor" : "deralakatte"}
                variant="compact"
              />
            </div>
          </div>
        </div>
        <p className="text-[14px] leading-relaxed mb-8 max-w-sm" style={{ color: c.cardMuted }}>
          {desc}
        </p>
        <div className="flex items-center gap-3" style={{ color: accent }}>
          <span className="text-[13px] font-bold uppercase tracking-wider">Explore {name}</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform group-hover:translate-x-1.5"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function BranchSelectorContent() {
  const c = useC();
  const navigate = useNavigate();
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem(IK);
    } catch {
      return false;
    }
  });
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const done = () => {
    try {
      sessionStorage.setItem(IK, "1");
    } catch {}
    setShowIntro(false);
  };

  useEffect(() => {
    document.title = "AB Fitness Hub | Gym in Kavoor & Deralakatte, Mangalore";
  }, []);

  return (
    <div style={{ minHeight: "100vh", width: "100%", position: "relative", background: c.bg }}>
      {/* Full-screen background image */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop&auto=format&q=85')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* Light dark overlay so gym image stays ~75% visible while text & white cards pop */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(180deg, rgba(8,8,8,0.32) 0%, rgba(8,8,8,0.25) 45%, rgba(8,8,8,0.45) 100%)",
        }}
      />
      {showIntro && <CinematicIntro onDone={done} />}
      {!showIntro && (
        <>
          <header
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 h-20"
            style={{
              background: "rgba(8,8,8,0.78)",
              borderBottom: "1px solid rgba(255,72,0,0.22)",
              backdropFilter: "blur(18px)",
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="logo-hover-wrap"
                style={{
                  position: "relative",
                  width: 46,
                  height: 46,
                  flexShrink: 0,
                  cursor: "default",
                }}
              >
                {/* spinning ring on hover */}
                <div
                  className="logo-spin-ring"
                  style={{
                    position: "absolute",
                    inset: -3,
                    borderRadius: "50%",
                    border: `2px solid transparent`,
                    borderTopColor: c.orange,
                    borderRightColor: c.orange + "55",
                    pointerEvents: "none",
                  }}
                />
                {/* glow pulse on hover */}
                <div
                  className="logo-glow-pulse"
                  style={{
                    position: "absolute",
                    inset: -6,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${c.orange}44 0%, transparent 70%)`,
                    pointerEvents: "none",
                    opacity: 0,
                  }}
                />
                <Logo size={46} />
              </div>
              <div>
                <div
                  className="font-black text-[16px] leading-none uppercase tracking-wider"
                  style={{ fontFamily: "Barlow Condensed, sans-serif", color: c.heroText }}
                >
                  AB Fitness Hub
                </div>
                <div
                  className="text-[9px] font-medium uppercase tracking-[0.25em] mt-0.5"
                  style={{ color: c.orange }}
                >
                  Mangalore
                </div>
              </div>
            </div>
          </header>

          <main className="pt-32 pb-20 px-6 sm:px-10 relative z-10">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-14">
                <div className="inline-flex items-center gap-3 mb-4">
                  <div
                    className="h-px w-10 rounded-full"
                    style={{
                      background: c.orange,
                      boxShadow: `0 0 8px ${c.orange}`,
                    }}
                  />
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.35em]"
                    style={{ color: c.orange }}
                  >
                    Select Your Location
                  </span>
                  <div
                    className="h-px w-10 rounded-full"
                    style={{
                      background: c.orange,
                      boxShadow: `0 0 8px ${c.orange}`,
                    }}
                  />
                </div>
                <h1
                  className="font-black uppercase leading-tight mb-4"
                  style={{
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    fontFamily: "Barlow Condensed, sans-serif",
                    color: c.heroText,
                    textShadow: "0 4px 24px rgba(0,0,0,0.5)",
                  }}
                >
                  Choose Your <span style={{ color: c.orange }}>Branch</span>
                </h1>
                <p className="text-[15px] max-w-lg mx-auto mb-5" style={{ color: c.heroMuted }}>
                  Select the AB Fitness Hub location closest to you to explore our facilities,
                  trainers, and programs.
                </p>
                <div className="flex justify-center">
                  <GoogleReviewsBadge branch="kavoor" variant="badge" isDark={true} />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                <BranchCard
                  name="Kavoor"
                  location="Mangalore"
                  desc="Our flagship branch in Kavoor featuring state-of-the-art equipment, expert trainers, and a motivating atmosphere for your fitness journey."
                  href="/kavoor"
                  accent={c.orangeDark}
                  badge="Flagship"
                />
                <BranchCard
                  name="Deralakatte"
                  location="Mangalore"
                  desc="Our modern branch in Deralakatte near NITTE University, featuring advanced equipment, expert trainers, and the AB Protein Hub nutrition bar."
                  href="/deralakatte"
                  accent={c.cyan}
                  badge="New Branch"
                />
              </div>

              {/* Lifestyle & Hub Features (White Cards over Dark Background) */}
              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                {/* Protein Hub Cafe */}
                <div
                  className="p-5 rounded-[24px] border flex flex-col justify-between gap-4 transition-all hover:scale-[1.01]"
                  style={{
                    background: "#ffffff",
                    borderColor: "rgba(255,255,255,0.9)",
                    boxShadow: "0 16px 40px rgba(0,0,0,0.38)",
                  }}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 text-xl"
                      style={{ background: "rgba(0, 122, 170, 0.1)" }}
                    >
                      🥤
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest" style={{ color: c.cyan }}>
                        At Deralakatte Branch
                      </div>
                      <h3
                        className="text-lg font-black uppercase"
                        style={{ fontFamily: "Barlow Condensed, sans-serif", color: c.cardText }}
                      >
                        AB Protein Hub &amp; Cafe
                      </h3>
                      <p className="text-xs mt-0.5" style={{ color: c.cardMuted }}>
                        Whey shakes, fresh cold-pressed juices &amp; post-workout recovery
                        nutrition.
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex items-center justify-between pt-2 border-t"
                    style={{ borderColor: c.cardBorder }}
                  >
                    <span className="text-[11px] font-bold" style={{ color: c.cyan }}>
                      100% Pure Whey
                    </span>
                    <button
                      onClick={() => navigate("/protein-hub")}
                      className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white transition-transform hover:scale-105 cursor-pointer"
                      style={{ background: c.cyan }}
                    >
                      View Menu
                    </button>
                  </div>
                </div>

                {/* Music Hub */}
                <div
                  className="p-5 rounded-[24px] border flex flex-col justify-between gap-4 transition-all hover:scale-[1.01]"
                  style={{
                    background: "#ffffff",
                    borderColor: "rgba(255,255,255,0.9)",
                    boxShadow: "0 16px 40px rgba(0,0,0,0.38)",
                  }}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 text-xl"
                      style={{ background: "rgba(255, 72, 0, 0.1)" }}
                    >
                      🎧
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest" style={{ color: c.orangeDark }}>
                        Official Sound System
                      </div>
                      <h3
                        className="text-lg font-black uppercase"
                        style={{ fontFamily: "Barlow Condensed, sans-serif", color: c.cardText }}
                      >
                        AB Music Hub &amp; Playlists
                      </h3>
                      <p className="text-xs mt-0.5" style={{ color: c.cardMuted }}>
                        Curated Spotify &amp; YouTube workout mixes tuned for heavy PRs and cardio.
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex items-center justify-between pt-2 border-t"
                    style={{ borderColor: c.cardBorder }}
                  >
                    <span className="text-[11px] font-bold" style={{ color: c.orangeDark }}>
                      120 - 165 BPM
                    </span>
                    <button
                      onClick={() => navigate("/music-hub")}
                      className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white transition-transform hover:scale-105 cursor-pointer"
                      style={{ background: c.orange }}
                    >
                      Listen Now
                    </button>
                  </div>
                </div>
              </div>

              {/* Free Trial Pass Quick Banner */}
              <div className="mt-6 text-center">
                <button
                  onClick={() => setTrialModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-transform hover:scale-105 cursor-pointer border"
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    borderColor: "rgba(255,255,255,0.28)",
                    color: "#ffffff",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <Dumbbell size={13} className="text-orange-400" />
                  <span>Not a member yet? Claim Free 1-Day Trial Pass</span>
                </button>
              </div>

              <div className="text-center mt-12">
                <p className="text-[12px]" style={{ color: "rgba(255,255,255,0.65)" }}>
                  More locations coming soon across Mangalore. Stay tuned!
                </p>
              </div>
            </div>
          </main>

          <FreeTrialModal
            isOpen={trialModalOpen}
            onClose={() => setTrialModalOpen(false)}
            defaultBranch="kavoor"
            theme="dark"
          />

          <footer
            className="py-8 px-6 text-center relative z-10"
            style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <Logo size={24} />
              <span
                className="font-bold text-[13px] uppercase tracking-wider"
                style={{ fontFamily: "Barlow Condensed, sans-serif", color: c.heroText }}
              >
                AB Fitness Hub
              </span>
            </div>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.6)" }}>
              © 2026 AB Fitness Hub, Mangalore. All rights reserved.
            </p>
          </footer>
        </>
      )}
    </div>
  );
}

export default function BranchSelector() {
  return <BranchSelectorContent />;
}
