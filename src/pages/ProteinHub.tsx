// AB Protein Hub — Deralakatte menu page
import { useState, useEffect, useRef, createContext, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Sun, Moon, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import logoImg from "@/imports/image-10.png";
import menuPhotoImg from "@/imports/AB fitness menu.png";
import heroBgVideo from "@/imports/ab_fit_5.mp4";

// ─── INLINE SVG ICONS (no emoji) ─────────────────────────────────────────────
function SvgIcon({ name, size = 20, color }: { name: string; size?: number; color: string }) {
  const icons: Record<string, React.ReactElement> = {
    cup: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" fill={color + "11"} />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    ),
    leaf: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"
          fill={color + "22"}
        />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
    bowl: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2a10 10 0 0 1 10 10H2A10 10 0 0 1 12 2z" fill={color + "22"} />
        <path d="M2 12c0 5.5 4.5 10 10 10s10-4.5 10-10" />
        <line x1="12" y1="12" x2="12" y2="22" />
      </svg>
    ),
    salad: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 21h10M12 21V11" />
        <path d="M12 11C10 9 7 9 5 11c2 0 4 1 5 2" fill={color + "11"} />
        <path d="M12 11c2-2 5-2 7 0-2 0-4 1-5 2" fill={color + "11"} />
        <path d="M12 7c0-2 2-4 4-4-1 2-1 4 0 5" />
        <path d="M12 7c0-2-2-4-4-4 1 2 1 4 0 5" />
      </svg>
    ),
    zap: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill={color + "22"} />
      </svg>
    ),
    flame: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M8.5 14.5A4.5 4.5 0 0 0 12 19a4.5 4.5 0 0 0 3.5-4.5C15.5 11 12 8 12 8s-.5 2-2 3c-1 .7-1.5 2-1.5 3.5z"
          fill={color + "33"}
        />
        <path d="M12 8C12 8 9 5 9 3c3 0 6 2 6 6 0 2-1.5 3.5-1.5 3.5" />
      </svg>
    ),
    delivery: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="1" y="3" width="15" height="13" rx="1" fill={color + "11"} />
        <path d="M16 8h4l3 3v5h-7V8z" fill={color + "11"} />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    phone: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1A19.5 19.5 0 0 1 5.8 13.7 19.8 19.8 0 0 1 2.7 5a2 2 0 0 1 2-2.2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.9 10.4a16 16 0 0 0 5.7 5.7l1-1a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.5 2.5z" />
      </svg>
    ),
    location: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill={color + "22"} />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    menu: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 6h18M3 12h18M3 18h18" />
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    arrow: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    ),
  };
  return (
    <span style={{ display: "inline-flex", width: size, height: size, flexShrink: 0 }}>
      {icons[name] ?? icons["check"]}
    </span>
  );
}

// ─── THEME (mirrors Deralakatte) ──────────────────────────────────────────────
type Colors = {
  bg: string;
  card: string;
  surface: string;
  orange: string;
  cyan: string;
  lime: string;
  text: string;
  muted: string;
  faint: string;
  border: string;
  borderFaint: string;
  navBg: string;
  navBorder: string;
  mobileMenuBg: string;
  isDark: boolean;
};
const DARK_C: Colors = {
  bg: "#080808",
  card: "#0f0f0f",
  surface: "#161616",
  orange: "#ff4800",
  cyan: "#00d4ff",
  lime: "#b3ff00",
  text: "#f0f0f0",
  muted: "#888888",
  faint: "#ffffff0a",
  border: "#ffffff10",
  borderFaint: "#ffffff08",
  navBg: "rgba(8,8,8,0.95)",
  navBorder: "#ff480022",
  mobileMenuBg: "#0a0a0a",
  isDark: true,
};
const LIGHT_C: Colors = {
  bg: "#f4f4f4",
  card: "#ffffff",
  surface: "#ebebeb",
  orange: "#d93c08",
  cyan: "#007aaa",
  lime: "#3d7000",
  text: "#0d0d0d",
  muted: "#666666",
  faint: "#00000007",
  border: "rgba(0,0,0,0.09)",
  borderFaint: "rgba(0,0,0,0.06)",
  navBg: "rgba(244,244,244,0.96)",
  navBorder: "rgba(217,60,8,0.2)",
  mobileMenuBg: "#eeeeee",
  isDark: false,
};
type ThemeCtx = { isDark: boolean; toggle: () => void };
const ThemeContext = createContext<ThemeCtx>({ isDark: true, toggle: () => {} });
const useTheme = () => useContext(ThemeContext);
const useC = (): Colors => (useTheme().isDark ? DARK_C : LIGHT_C);

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem("ab-theme");
    if (saved === "dark") return true;
    if (saved === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const toggle = () => {
    document.documentElement.classList.add("theme-switching");
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem("ab-theme", next ? "dark" : "light");
      return next;
    });
    setTimeout(() => document.documentElement.classList.remove("theme-switching"), 450);
  };
  return <ThemeContext.Provider value={{ isDark, toggle }}>{children}</ThemeContext.Provider>;
}

// ─── THEME TOGGLE ─────────────────────────────────────────────────────────────
function ThemeToggle() {
  const { isDark, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        width: 62,
        height: 30,
        borderRadius: 15,
        background: isDark ? "#1c1c1c" : "#e0e0e0",
        border: `1.5px solid ${isDark ? "rgba(255,72,0,0.3)" : "rgba(0,0,0,0.15)"}`,
        cursor: "pointer",
        flexShrink: 0,
        transition: "background 0.3s ease, border-color 0.3s ease",
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 6,
          display: "flex",
          alignItems: "center",
          opacity: isDark ? 1 : 0,
          transition: "opacity 0.2s",
        }}
      >
        <Moon size={11} color="#00d4ff" />
      </span>
      <span
        style={{
          position: "absolute",
          right: 6,
          display: "flex",
          alignItems: "center",
          opacity: isDark ? 0 : 1,
          transition: "opacity 0.2s",
        }}
      >
        <Sun size={11} color="#d93c08" />
      </span>
      <span
        style={{
          position: "absolute",
          width: 22,
          height: 22,
          borderRadius: "50%",
          background: isDark ? "#ff4800" : "#d93c08",
          left: isDark ? 34 : 4,
          transition: "left 0.3s cubic-bezier(0.34,1.56,0.64,1), background 0.3s",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: isDark ? "0 0 8px rgba(255,72,0,0.5)" : "0 1px 4px rgba(0,0,0,0.25)",
        }}
      >
        {isDark ? <Moon size={11} color="#fff" /> : <Sun size={11} color="#fff" />}
      </span>
    </button>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav() {
  const c = useC();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? c.navBg : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? `1px solid ${c.navBorder}` : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-[66px]">
        {/* Logo + wordmark */}
        <button
          onClick={() => navigate("/deralakatte")}
          className="flex items-center gap-2.5 cursor-pointer"
          style={{ background: "none", border: "none" }}
        >
          <img
            src={logoImg}
            alt="AB Fitness Hub"
            width={40}
            height={40}
            className="rounded-full object-cover"
            style={{ boxShadow: `0 0 0 1.5px ${c.orange}66` }}
          />
          <div>
            <div
              className="font-bold text-[13px] leading-none"
              style={{
                fontFamily: "Barlow Condensed, sans-serif",
                letterSpacing: "0.12em",
                color: c.text,
              }}
            >
              AB FITNESS HUB
            </div>
            <div
              className="text-[9px] font-semibold tracking-[0.3em] uppercase"
              style={{ color: c.orange }}
            >
              Protein Hub · Deralakatte
            </div>
          </div>
        </button>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <button
            onClick={() => navigate("/music-hub")}
            className="inline-flex items-center gap-1.5 font-semibold text-[13px] px-4 py-2 rounded-full border transition-all duration-200 hover:scale-105 cursor-pointer"
            style={{
              borderColor: `${c.orange}44`,
              background: `${c.orange}12`,
              color: c.orange,
            }}
          >
            Music Hub 🎧
          </button>
          <button
            onClick={() => navigate("/deralakatte")}
            className="inline-flex items-center gap-2 font-semibold text-[13px] px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
            style={{
              background: c.orange,
              color: "#fff",
              boxShadow: c.isDark ? `0 0 20px ${c.orange}55` : `0 2px 12px ${c.orange}55`,
            }}
          >
            ← Back to Gym
          </button>
        </div>

        {/* Mobile hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            className="p-2"
            style={{ color: c.text }}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span
              className={`block w-5 h-0.5 mb-1.5 transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`}
              style={{ background: c.text }}
            />
            <span
              className={`block w-5 h-0.5 mb-1.5 transition-all ${open ? "opacity-0" : ""}`}
              style={{ background: c.text }}
            />
            <span
              className={`block w-5 h-0.5 transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`}
              style={{ background: c.text }}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-40" : "max-h-0"}`}
        style={{ background: c.mobileMenuBg, borderTop: `1px solid ${c.navBorder}` }}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          <button
            onClick={() => {
              setOpen(false);
              navigate("/music-hub");
            }}
            className="font-semibold text-sm text-left"
            style={{ color: c.orange, background: "none", border: "none", cursor: "pointer" }}
          >
            AB Music Hub 🎧
          </button>
          <button
            onClick={() => {
              setOpen(false);
              navigate("/deralakatte");
            }}
            className="font-semibold text-sm text-left"
            style={{ color: c.orange, background: "none", border: "none", cursor: "pointer" }}
          >
            ← Back to Gym
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── HERO BANNER ──────────────────────────────────────────────────────────────
function Hero() {
  const c = useC();
  return (
    <section
      className="relative pt-[66px] pb-0 overflow-hidden bg-black"
    >
      {/* Full-bleed muted looping background reel */}
      <video
        src={heroBgVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />

      {/* Warm cinematic scrim for crisp text readability */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: c.isDark
            ? "linear-gradient(180deg, rgba(10,5,0,0.62) 0%, rgba(10,5,0,0.52) 48%, rgba(8,4,0,0.82) 100%)"
            : "linear-gradient(180deg, rgba(18,10,0,0.5) 0%, rgba(14,8,0,0.44) 48%, rgba(12,6,0,0.74) 100%)",
        }}
      />

      {/* Subtle brand radial glow */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 42%, ${c.orange}24 0%, transparent 72%)`,
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center relative z-10">
        {/* Icon badge */}
        <div
          className="inline-flex items-center justify-center w-20 h-20 rounded-[24px] mb-6 mx-auto backdrop-blur-md"
          style={{
            background: "rgba(0,0,0,0.42)",
            border: `2px solid ${c.orange}99`,
            boxShadow: `0 0 32px ${c.orange}44`,
          }}
        >
          <SvgIcon name="cup" size={44} color="#ff6a2b" />
        </div>

        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 backdrop-blur-md"
          style={{
            background: "rgba(0,0,0,0.45)",
            border: "1px solid rgba(255,106,43,0.55)",
          }}
        >
          <span
            className="text-[11px] font-bold uppercase tracking-widest"
            style={{ color: "#ff8c42" }}
          >
            AB Fitness Hub
          </span>
        </div>

        <h1
          className="font-black uppercase leading-tight mb-3"
          style={{
            fontFamily: "Barlow Condensed, sans-serif",
            fontSize: "clamp(2.6rem,7vw,4.5rem)",
            color: "#ffffff",
            textShadow: "0 4px 24px rgba(0,0,0,0.65)",
          }}
        >
          AB{" "}
          <span
            style={{
              color: "#ff5a1f",
              textShadow: "0 0 36px rgba(255,72,0,0.65), 0 4px 20px rgba(0,0,0,0.6)",
            }}
          >
            PROTEIN
          </span>{" "}
          HUB
        </h1>

        <p
          className="text-[14px] leading-relaxed mb-5 max-w-lg mx-auto font-medium"
          style={{
            color: "rgba(255,255,255,0.9)",
            textShadow: "0 2px 12px rgba(0,0,0,0.7)",
          }}
        >
          Hotel Plaza Avenue, beside NITTE University, near Yenepoya Hospital,
          <br />
          Deralakatte, Ullal, Karnataka 575018
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <a
            href="tel:8075506251"
            className="inline-flex items-center gap-2 font-bold text-[13px] px-5 py-2.5 rounded-full transition-all hover:scale-105"
            style={{
              background: c.orange,
              color: "#fff",
              boxShadow: `0 0 24px ${c.orange}66`,
            }}
          >
            <SvgIcon name="phone" size={15} color="#fff" /> 8075506251
          </a>
          <div
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[12px] font-bold backdrop-blur-md"
            style={{
              background: "rgba(0,0,0,0.48)",
              border: "1px solid rgba(255,255,255,0.22)",
              color: "rgba(255,255,255,0.92)",
            }}
          >
            <SvgIcon name="delivery" size={15} color="#ffffff" /> Available on Swiggy &amp; Zomato
          </div>
        </div>

        {/* Ticker strip */}
        <div
          className="rounded-[14px] px-6 py-3 text-[12px] font-bold uppercase tracking-widest"
          style={{
            background: c.orange,
            color: "#fff",
            boxShadow: `0 8px 28px rgba(0,0,0,0.45), 0 0 24px ${c.orange}55`,
          }}
        >
          Protein Shakes &nbsp;·&nbsp; Smoothies &nbsp;·&nbsp; Oats &amp; Bowls &nbsp;·&nbsp; Salads
          &amp; Sandwiches &nbsp;·&nbsp; Fresh Juices &nbsp;·&nbsp; Milkshakes &nbsp;·&nbsp; Power
          Combos
        </div>
      </div>
    </section>
  );
}

// ─── MAIN MENU SECTION (CIRCULAR ORBIT AROUND CENTER MENU PHOTO) ─────────────
interface OrbitCategory {
  id: string;
  icon: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  priceFrom: string;
  badge?: string;
  items: { name: string; price: string }[];
}

function MenuSection() {
  const c = useC();

  const categories: OrbitCategory[] = [
    {
      id: "protein-shakes",
      icon: "cup",
      title: "Protein Shakes",
      shortTitle: "Protein Shakes",
      subtitle: "Premium recovery for peak performance.",
      accent: c.orange,
      priceFrom: "₹130",
      items: [
        { name: "Dry Fruit", price: "180" },
        { name: "Apple Cinnamon", price: "160" },
        { name: "Peanut Butter", price: "150" },
        { name: "Chocolate Cream", price: "150" },
        { name: "Coffee", price: "150" },
        { name: "Banana Dates", price: "130" },
        { name: "Vanilla", price: "150" },
      ],
    },
    {
      id: "smoothies",
      icon: "leaf",
      title: "Smoothies",
      shortTitle: "Smoothies",
      subtitle: "Natural energy & nutrient boost.",
      accent: c.lime,
      priceFrom: "₹80",
      items: [
        { name: "Dry Fruit", price: "130" },
        { name: "Blueberry / Strawberry / Mango", price: "120" },
        { name: "Chocolate Cream", price: "150" },
        { name: "Dates / Grape", price: "150" },
        { name: "Oats / Banana", price: "80" },
      ],
    },
    {
      id: "oats-bowls",
      icon: "bowl",
      title: "Oats & Bowls",
      shortTitle: "Oats & Bowls",
      subtitle: "Perfect pre or post-workout fuel.",
      accent: c.cyan,
      priceFrom: "₹100",
      items: [
        { name: "Nutty Fruit", price: "130" },
        { name: "Rolled Oats with Chia", price: "100" },
        { name: "Oats Mix Fruit / Chocolate Bowl", price: "100" },
      ],
    },
    {
      id: "salads-sandwiches",
      icon: "salad",
      title: "Salads & Sandwiches",
      shortTitle: "Salads & Toast",
      subtitle: "Fresh, healthy & protein-friendly bites.",
      accent: c.lime,
      priceFrom: "₹80",
      items: [
        { name: "Fruit Salad Bowl", price: "150" },
        { name: "Veg Salad", price: "120" },
        { name: "Choco-PB Banana Sandwich", price: "100" },
        { name: "PB Banana Sandwich", price: "80" },
      ],
    },
    {
      id: "fresh-juices",
      icon: "zap",
      title: "Fresh Juices",
      shortTitle: "Fresh Juices",
      subtitle: "Hydration & refreshers made fresh.",
      accent: c.isDark ? "#00d4ff" : "#007aaa",
      priceFrom: "₹50",
      items: [
        { name: "ABC", price: "80" },
        { name: "Mix Fruit", price: "80" },
        { name: "Pineapple", price: "60" },
        { name: "Pine Malon", price: "60" },
        { name: "Maskmelon", price: "60" },
        { name: "Watermelon", price: "50" },
      ],
    },
    {
      id: "milkshakes",
      icon: "cup",
      title: "Milkshakes",
      shortTitle: "Milkshakes",
      subtitle: "Thick, creamy & refreshing blends.",
      accent: "#f59e0b",
      priceFrom: "₹70",
      items: [
        { name: "Mix Fruit", price: "100" },
        { name: "Dry Fruit", price: "100" },
        { name: "Apple / Mango", price: "80" },
        { name: "Strawberry / Blueberry", price: "80" },
        { name: "Dates / Banana", price: "80" },
        { name: "Pineapple / Grape", price: "70" },
      ],
    },
    {
      id: "power-combos",
      icon: "flame",
      title: "Power Combos",
      shortTitle: "Power Combos",
      subtitle: "The Ultimate Gym Fuel.",
      accent: "#ff4800",
      priceFrom: "₹160",
      badge: "Best Value",
      items: [
        { name: "Salad + Protein Shake", price: "215" },
        { name: "Salad + Smoothie", price: "195" },
        { name: "Sandwich + Protein Shake", price: "195" },
        { name: "Sandwich + Smoothie", price: "185" },
        { name: "Salad + Fresh Juice", price: "180" },
        { name: "Sandwich + Fresh Juice", price: "160" },
      ],
    },
  ];

  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const angleRef = useRef<number>(-Math.PI / 2);
  const hoveredRef = useRef<boolean>(false);
  const modalOpenRef = useRef<boolean>(false);
  const reducedMotionRef = useRef<boolean>(false);
  const radiusRef = useRef<{ rx: number; ry: number }>({ rx: 320, ry: 260 });

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [menuZoomOpen, setMenuZoomOpen] = useState<boolean>(false);
  const [stageSize, setStageSize] = useState<{ h: number; centerW: number; rx: number; ry: number }>({
    h: 720,
    centerW: 310,
    rx: 320,
    ry: 255,
  });

  useEffect(() => {
    modalOpenRef.current = selectedIdx !== null || menuZoomOpen;
  }, [selectedIdx, menuZoomOpen]);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Responsive circular orbit sizing
  useEffect(() => {
    const updateSize = () => {
      const w = stageRef.current?.clientWidth ?? window.innerWidth;
      let centerW = 290;
      let rx = 340;
      let ry = 250;
      let h = 720;

      if (w < 460) {
        centerW = Math.min(182, Math.max(152, Math.round(w * 0.44)));
        rx = Math.max(122, Math.round(w * 0.36));
        ry = Math.max(166, Math.round(centerW * 1.05));
        h = ry * 2 + 120;
      } else if (w < 768) {
        centerW = 215;
        rx = Math.min(245, Math.round(w * 0.35));
        ry = 220;
        h = 600;
      } else if (w < 1024) {
        centerW = 260;
        rx = Math.min(310, Math.round(w * 0.34));
        ry = 248;
        h = 680;
      } else {
        centerW = 292;
        rx = 375;
        ry = 255;
        h = 710;
      }

      radiusRef.current = { rx, ry };
      setStageSize({ h, centerW, rx, ry });
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // 60fps smooth circular orbiting loop (cards stay upright & readable!)
  useEffect(() => {
    const count = categories.length;
    const step = (Math.PI * 2) / count;
    const omega = (Math.PI * 2) / 34; // smooth 34s full circle
    let rafId = 0;
    let prev = performance.now();

    const positionNodes = () => {
      const { rx, ry } = radiusRef.current;
      const base = angleRef.current;
      for (let i = 0; i < count; i++) {
        const el = nodeRefs.current[i];
        if (!el) continue;
        const theta = base + i * step;
        const x = Math.cos(theta) * rx;
        const y = Math.sin(theta) * ry;
        const depth = (Math.sin(theta) + 1) / 2; // subtle foreground emphasis at bottom arc
        const scale = 0.92 + depth * 0.1;
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(Math.round(20 + depth * 15));
      }
    };

    positionNodes();

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      if (
        !hoveredRef.current &&
        !modalOpenRef.current &&
        !reducedMotionRef.current &&
        document.visibilityState === "visible"
      ) {
        angleRef.current += omega * dt;
      }
      positionNodes();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [categories.length]);

  // Modal keyboard controls + body scroll lock
  useEffect(() => {
    if (selectedIdx === null && !menuZoomOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIdx(null);
        setMenuZoomOpen(false);
      } else if (selectedIdx !== null && e.key === "ArrowRight") {
        setSelectedIdx((i) => (i === null ? null : (i + 1) % categories.length));
      } else if (selectedIdx !== null && e.key === "ArrowLeft") {
        setSelectedIdx((i) =>
          i === null ? null : (i - 1 + categories.length) % categories.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIdx, menuZoomOpen, categories.length]);

  const activeCategory = selectedIdx !== null ? categories[selectedIdx] : null;

  return (
    <section className="overflow-hidden" style={{ background: c.bg, paddingBottom: 80 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        {/* Section label */}
        <div className="text-center mb-6 sm:mb-8">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
            style={{ background: `${c.orange}18`, border: `1px solid ${c.orange}33` }}
          >
            <span
              className="text-[11px] font-bold uppercase tracking-widest"
              style={{ color: c.orange }}
            >
              Interactive Menu Circle
            </span>
          </div>
          <h2
            className="font-black uppercase"
            style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: "clamp(2rem,5vw,3.1rem)",
              color: c.text,
            }}
          >
            Fuel Your <span style={{ color: c.orange }}>Performance</span>
          </h2>
          <p className="text-[14px] mt-2 max-w-md mx-auto" style={{ color: c.muted }}>
            Click any moving category around the menu to open its full price list — close it and the
            circle keeps moving.
          </p>
        </div>

        {/* Circular Orbit Stage: Menu Photo in Center + 7 Orbiting Category Lists */}
        <div
          ref={stageRef}
          className="relative w-full mx-auto select-none mb-8"
          style={{ height: `${stageSize.h}px` }}
          onMouseEnter={() => {
            hoveredRef.current = true;
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
          }}
        >
          {/* Ambient radial glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              width: `${Math.min(760, stageSize.rx * 2.2)}px`,
              height: `${Math.min(560, stageSize.ry * 2.1)}px`,
              background: c.isDark
                ? `radial-gradient(ellipse at center, ${c.orange}20 0%, #f59e0b10 45%, transparent 72%)`
                : `radial-gradient(ellipse at center, ${c.orange}16 0%, #f59e0b0e 45%, transparent 72%)`,
            }}
          />

          {/* Outer Dashed Orbit Ring matching exact ellipse path */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full orbit-glow-ring"
            style={{
              width: `${stageSize.rx * 2}px`,
              height: `${stageSize.ry * 2}px`,
              border: `1.5px dashed ${c.isDark ? "rgba(245,158,11,0.42)" : "rgba(217,60,8,0.3)"}`,
              boxShadow: c.isDark
                ? `0 0 36px ${c.orange}14, inset 0 0 36px ${c.orange}0d`
                : `0 0 30px ${c.orange}10`,
            }}
          />

          {/* Inner Subtle Ring */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: `${Math.round(stageSize.rx * 1.45)}px`,
              height: `${Math.round(stageSize.ry * 1.45)}px`,
              border: `1px solid ${c.isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}`,
            }}
          />

          {/* CENTERPIECE: Full AB Protein Hub Menu Photo */}
          <button
            type="button"
            onClick={() => setMenuZoomOpen(true)}
            aria-label="Zoom full AB Protein Hub menu photo"
            className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 rounded-[22px] overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.03] focus:outline-none"
            style={{
              width: `${stageSize.centerW}px`,
              border: `2.5px solid ${c.orange}88`,
              background: "#000",
              boxShadow: c.isDark
                ? `0 0 55px ${c.orange}33, 0 22px 50px rgba(0,0,0,0.85)`
                : `0 0 38px ${c.orange}22, 0 20px 48px rgba(0,0,0,0.22)`,
            }}
          >
            <img
              src={menuPhotoImg}
              alt="AB Protein Hub full menu"
              className="w-full h-auto block"
            />
            <div
              className="absolute inset-x-0 bottom-0 py-2.5 px-3 flex items-center justify-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity"
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.35) 70%, transparent 100%)",
              }}
            >
              <ZoomIn size={13} className="text-[#fbbf24]" />
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white">
                Tap Menu to Zoom
              </span>
            </div>
          </button>

          {/* 7 Orbiting Category Cards */}
          {categories.map((cat, idx) => (
            <button
              key={cat.id}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="absolute left-1/2 top-1/2 will-change-transform cursor-pointer text-left rounded-[18px] px-3 py-2.5 sm:px-4 sm:py-3 transition-shadow duration-200 hover:shadow-2xl group focus:outline-none"
              style={{
                width: stageSize.centerW < 200 ? "136px" : "186px",
                background: c.isDark ? "rgba(18,18,18,0.92)" : "rgba(255,255,255,0.96)",
                border: `1.5px solid ${cat.accent}66`,
                backdropFilter: "blur(12px)",
                boxShadow: c.isDark
                  ? `0 12px 28px rgba(0,0,0,0.7), 0 0 18px ${cat.accent}26`
                  : `0 10px 26px rgba(0,0,0,0.12), 0 0 14px ${cat.accent}1f`,
              }}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <div
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-[11px] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: `${cat.accent}22`, border: `1px solid ${cat.accent}44` }}
                >
                  <SvgIcon name={cat.icon} size={stageSize.centerW < 200 ? 16 : 20} color={cat.accent} />
                </div>
                <div className="min-w-0 flex-1">
                  <div
                    className="font-black uppercase leading-tight truncate text-[12px] sm:text-[14px]"
                    style={{ fontFamily: "Barlow Condensed, sans-serif", color: c.text }}
                  >
                    {stageSize.centerW < 200 ? cat.shortTitle : cat.title}
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[10px] sm:text-[11px] font-bold" style={{ color: cat.accent }}>
                      From {cat.priceFrom}
                    </span>
                    <span className="hidden sm:inline text-[10px]" style={{ color: c.muted }}>
                      · {cat.items.length} items
                    </span>
                  </div>
                </div>
              </div>
              {/* Mini preview of top 2 items on larger screens */}
              <div className="hidden sm:block mt-2 pt-1.5 space-y-0.5" style={{ borderTop: `1px solid ${c.borderFaint}` }}>
                {cat.items.slice(0, 2).map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="truncate" style={{ color: c.muted }}>
                      {item.name}
                    </span>
                    <span className="font-bold shrink-0" style={{ color: cat.accent }}>
                      ₹{item.price}
                    </span>
                  </div>
                ))}
              </div>
            </button>
          ))}
        </div>

        {/* Quick-tap Category Pills (handy shortcut on mobile & desktop) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat, idx) => (
            <button
              key={`pill-${cat.id}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all hover:scale-105 cursor-pointer"
              style={{
                background: c.card,
                border: `1px solid ${cat.accent}55`,
                color: c.text,
              }}
            >
              <SvgIcon name={cat.icon} size={13} color={cat.accent} />
              {cat.shortTitle}
            </button>
          ))}
        </div>

        {/* Swiggy / Zomato badge */}
        <div
          className="rounded-[18px] px-6 py-5 flex flex-wrap items-center justify-between gap-4"
          style={{ background: c.card, border: `1px solid ${c.border}` }}
        >
          <div>
            <div
              className="font-black text-[16px] uppercase"
              style={{ fontFamily: "Barlow Condensed, sans-serif", color: c.text }}
            >
              Order Online
            </div>
            <div className="text-[13px] mt-0.5" style={{ color: c.muted }}>
              Available on Swiggy &amp; Zomato — fresh delivery to your doorstep
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[12px] font-bold text-[13px]"
              style={{ background: "#fc8019", color: "#fff" }}
            >
              <SvgIcon name="delivery" size={14} color="#fff" /> Swiggy
            </div>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[12px] font-bold text-[13px]"
              style={{ background: "#e23744", color: "#fff" }}
            >
              <SvgIcon name="menu" size={14} color="#fff" /> Zomato
            </div>
          </div>
        </div>

        {/* Small print */}
        <p className="text-center text-[11px] mt-4" style={{ color: c.muted }}>
          Prices are in INR. Menu subject to change.
        </p>
      </div>

      {/* ── EXPANDED CATEGORY MODAL (pauses orbit while open, resumes on close) ── */}
      {activeCategory && selectedIdx !== null && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={() => setSelectedIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeCategory.title}
        >
          {/* Prev Category */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx((selectedIdx - 1 + categories.length) % categories.length);
            }}
            aria-label="Previous category"
            className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white items-center justify-center cursor-pointer transition-all"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next Category */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx((selectedIdx + 1) % categories.length);
            }}
            aria-label="Next category"
            className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white items-center justify-center cursor-pointer transition-all"
          >
            <ChevronRight size={24} />
          </button>

          <div
            className="animate-menu-pop relative w-full max-w-lg rounded-[26px] overflow-hidden shadow-2xl"
            style={{
              background: c.card,
              border: `2px solid ${activeCategory.accent}88`,
              boxShadow: `0 24px 64px rgba(0,0,0,0.55), 0 0 40px ${activeCategory.accent}28`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="px-6 py-5 flex items-center gap-4"
              style={{
                background: `${activeCategory.accent}20`,
                borderBottom: `1px solid ${activeCategory.accent}44`,
              }}
            >
              <div
                className="w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0"
                style={{
                  background: `${activeCategory.accent}26`,
                  border: `1.5px solid ${activeCategory.accent}55`,
                }}
              >
                <SvgIcon name={activeCategory.icon} size={26} color={activeCategory.accent} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    className="font-black uppercase text-[24px] leading-none"
                    style={{ fontFamily: "Barlow Condensed, sans-serif", color: c.text }}
                  >
                    {activeCategory.title}
                  </h3>
                  {activeCategory.badge && (
                    <span
                      className="text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider text-white"
                      style={{ background: activeCategory.accent }}
                    >
                      {activeCategory.badge}
                    </span>
                  )}
                </div>
                <p className="text-[12px] italic mt-1" style={{ color: c.muted }}>
                  {activeCategory.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close and resume circle"
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-110"
                style={{
                  background: c.isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
                  color: c.text,
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Full Itemized Price List */}
            <div className="p-6 max-h-[60vh] overflow-y-auto space-y-2.5">
              {activeCategory.items.map((item, i) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-4 px-4 py-3 rounded-[14px]"
                  style={{
                    background: i % 2 === 0 ? `${activeCategory.accent}10` : c.faint,
                    border: `1px solid ${activeCategory.accent}22`,
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <SvgIcon name="check" size={14} color={activeCategory.accent} />
                    <span className="text-[14px] font-medium" style={{ color: c.text }}>
                      {item.name}
                    </span>
                  </div>
                  <span
                    className="font-black text-[18px] shrink-0"
                    style={{
                      fontFamily: "Barlow Condensed, sans-serif",
                      color: activeCategory.accent,
                    }}
                  >
                    ₹{item.price}/-
                  </span>
                </div>
              ))}
            </div>

            {/* Footer Controls */}
            <div
              className="px-6 py-4 flex items-center justify-between gap-3"
              style={{ borderTop: `1px solid ${c.border}`, background: c.surface }}
            >
              <div className="flex sm:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx((selectedIdx - 1 + categories.length) % categories.length)
                  }
                  className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                  style={{ background: c.card, border: `1px solid ${c.border}`, color: c.text }}
                  aria-label="Previous"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx((selectedIdx + 1) % categories.length)}
                  className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                  style={{ background: c.card, border: `1px solid ${c.border}`, color: c.text }}
                  aria-label="Next"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
              <span className="hidden sm:inline text-[11px] font-medium" style={{ color: c.muted }}>
                {selectedIdx + 1} of {categories.length} · Circle paused while viewing
              </span>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                className="ml-auto px-5 py-2 rounded-full text-[12px] font-bold text-white cursor-pointer transition-transform hover:scale-105"
                style={{ background: activeCategory.accent }}
              >
                Close &amp; Resume
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── FULL MENU PHOTO ZOOM LIGHTBOX ── */}
      {menuZoomOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setMenuZoomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Full AB Protein Hub menu photo"
        >
          <button
            type="button"
            onClick={() => setMenuZoomOpen(false)}
            aria-label="Close zoomed menu photo"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X size={20} />
          </button>
          <img
            src={menuPhotoImg}
            alt="AB Protein Hub full menu zoomed"
            className="animate-menu-pop max-w-full max-h-[90vh] rounded-[20px] object-contain shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const c = useC();
  const navigate = useNavigate();
  return (
    <footer
      className="py-8 px-4 text-center"
      style={{ background: c.surface, borderTop: `1px solid ${c.border}` }}
    >
      <img
        src={logoImg}
        alt="AB Fitness Hub"
        width={36}
        height={36}
        className="rounded-full object-cover mx-auto mb-3"
        style={{ boxShadow: `0 0 0 1.5px ${c.orange}66` }}
      />
      <div
        className="font-black text-[14px] uppercase tracking-wider mb-1"
        style={{ fontFamily: "Barlow Condensed, sans-serif", color: c.text }}
      >
        AB Protein Hub
      </div>
      <div
        className="text-[11px] mb-4 flex items-center justify-center gap-1.5"
        style={{ color: c.muted }}
      >
        <SvgIcon name="location" size={12} color={c.muted} /> Hotel Plaza Avenue, Deralakatte,
        Mangalore
        <span className="mx-1">·</span>
        <SvgIcon name="phone" size={12} color={c.muted} /> 8075506251
      </div>
      <button
        onClick={() => navigate("/deralakatte")}
        className="inline-flex items-center gap-2 font-semibold text-[13px] px-5 py-2.5 rounded-full transition-all hover:scale-105"
        style={{
          background: c.orange,
          color: "#fff",
          border: "none",
          cursor: "pointer",
          boxShadow: c.isDark ? `0 0 16px ${c.orange}44` : "none",
        }}
      >
        ← Back to AB Fitness Hub
      </button>
      <p className="text-[11px] mt-4" style={{ color: c.muted }}>
        © 2026 AB Fitness Hub, Deralakatte. All rights reserved.
      </p>
    </footer>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
function ProteinHubContent() {
  const c = useC();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "AB Protein Hub | Deralakatte, Mangalore";
  }, []);
  return (
    <div style={{ background: c.bg, minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <MenuSection />
      <Footer />
    </div>
  );
}

export default function ProteinHub() {
  return (
    <ThemeProvider>
      <ProteinHubContent />
    </ThemeProvider>
  );
}
