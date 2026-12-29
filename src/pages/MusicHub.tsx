// AB Fitness - Music Hub (clean Spotify-inspired workout playlists & song requests)

import { useState, useEffect, createContext, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sun,
  Moon,
  Play,
  ExternalLink,
  Share2,
  Check,
  ListMusic,
  Plus,
  Clock,
  Menu,
  X,
  MessageCircle,
  Search,
} from "lucide-react";

import logoImg from "@/imports/image-10.png";
import gymImg1 from "@/imports/deralakatte-gallery-1.jpg";
import gymImg2 from "@/imports/deralakatte-gallery-2.jpg";
import gymImg3 from "@/imports/deralakatte-gallery-3.jpg";
import gymImg4 from "@/imports/deralakatte-gallery-4.jpg";
import gymImg5 from "@/imports/deralakatte-gallery-5.jpg";
import gymImg6 from "@/imports/deralakatte-gallery-6.jpg";
import gymImg7 from "@/imports/deralakatte-gallery-7.jpg";
import gymFacilityPhoto from "@/imports/ABabt.jpeg";

// ─── THEME (SPOTIFY DARK / CLEAN LIGHT) ───────────────────────────────────────
type Colors = {
  bg: string;
  panel: string;
  card: string;
  cardHover: string;
  border: string;
  text: string;
  muted: string;
  subdued: string;
  accent: string;
  accentHover: string;
  brand: string;
  chipBg: string;
  chipActiveBg: string;
  chipActiveText: string;
  inputBg: string;
  isDark: boolean;
};

const DARK_C: Colors = {
  bg: "#000000",
  panel: "#121212",
  card: "#181818",
  cardHover: "#282828",
  border: "rgba(255,255,255,0.08)",
  text: "#ffffff",
  muted: "#b3b3b3",
  subdued: "#727272",
  accent: "#1db954",
  accentHover: "#1ed760",
  brand: "#ff4800",
  chipBg: "rgba(255,255,255,0.08)",
  chipActiveBg: "#ffffff",
  chipActiveText: "#000000",
  inputBg: "#242424",
  isDark: true,
};

const LIGHT_C: Colors = {
  bg: "#f4f4f5",
  panel: "#ffffff",
  card: "#f8f8f9",
  cardHover: "#ededf0",
  border: "rgba(0,0,0,0.08)",
  text: "#111111",
  muted: "#5f6368",
  subdued: "#8c9196",
  accent: "#16a34a",
  accentHover: "#15803d",
  brand: "#d93c08",
  chipBg: "rgba(0,0,0,0.06)",
  chipActiveBg: "#111111",
  chipActiveText: "#ffffff",
  inputBg: "#f2f2f4",
  isDark: false,
};

type ThemeCtx = { isDark: boolean; toggle: () => void };
const ThemeContext = createContext<ThemeCtx>({ isDark: true, toggle: () => {} });
const useTheme = () => useContext(ThemeContext);
const useC = (): Colors => (useTheme().isDark ? DARK_C : LIGHT_C);

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("ab-theme");
      if (saved === "dark") return true;
      if (saved === "light") return false;
    } catch {
      /* ignore */
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const toggle = () => {
    document.documentElement.classList.add("theme-switching");
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("ab-theme", next ? "dark" : "light");
      } catch {
        /* ignore */
      }
      return next;
    });
    setTimeout(() => document.documentElement.classList.remove("theme-switching"), 450);
  };

  return <ThemeContext.Provider value={{ isDark, toggle }}>{children}</ThemeContext.Provider>;
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
type PlaylistCategory = "all" | "beast" | "cardio" | "hiphop" | "desi" | "cooldown";

type Playlist = {
  id: string;
  category: PlaylistCategory;
  title: string;
  description: string;
  bpm: string;
  duration: string;
  tracksCount: string;
  tint: string;
  coverImage: string;
  spotifyId: string;
  spotifyUrl: string;
  youtubeId: string;
  youtubeUrl: string;
  artists: string;
};

type TrackRow = {
  id: string;
  title: string;
  artist: string;
  vibe: string;
  bpm: string;
  coverImage: string;
  targetPlaylistId: string;
};

const CATEGORIES: { id: PlaylistCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "beast", label: "Strength" },
  { id: "cardio", label: "Cardio" },
  { id: "hiphop", label: "Hip-Hop" },
  { id: "desi", label: "Desi Bass" },
  { id: "cooldown", label: "Recovery" },
];

const PLAYLISTS: Playlist[] = [
  {
    id: "beast-mode-phonk",
    category: "beast",
    title: "Beast Mode & Phonk",
    description: "Heavy bass and aggressive drift phonk built for PR sets.",
    bpm: "155–165 BPM",
    duration: "3 hr 45 min",
    tracksCount: "68 songs",
    tint: "#7f1d1d",
    coverImage: gymImg2,
    spotifyId: "37i9dQZF1DX76Wlfdnj7AP",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX76Wlfdnj7AP",
    youtubeId: "V1bFr2KGq1g",
    youtubeUrl: "https://music.youtube.com/search?q=beast+mode+gym+phonk+workout",
    artists: "Ghostface Playa, Kordhell, DVRST, Mick Gordon",
  },
  {
    id: "cardio-hiit-rush",
    category: "cardio",
    title: "Cardio & HIIT Rush",
    description: "Driving tech house and EDM pulse for sprints and conditioning.",
    bpm: "130–138 BPM",
    duration: "2 hr 55 min",
    tracksCount: "54 songs",
    tint: "#0c4a6e",
    coverImage: gymImg4,
    spotifyId: "37i9dQZF1DXdURbg6aqWOh",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DXdURbg6aqWOh",
    youtubeId: "tAGnKpE4NCI",
    youtubeUrl: "https://music.youtube.com/search?q=cardio+hiit+workout+edm+beats",
    artists: "FISHER, Fred again.., Sub Focus, John Summit",
  },
  {
    id: "gym-floor-hiphop",
    category: "hiphop",
    title: "Daily Floor Pump",
    description: "Trap, 808s, and timeless hip-hop anthems for push, pull, and legs.",
    bpm: "120–128 BPM",
    duration: "3 hr 20 min",
    tracksCount: "62 songs",
    tint: "#365314",
    coverImage: gymImg1,
    spotifyId: "37i9dQZF1DWTl4ym9csNA2",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DWTl4ym9csNA2",
    youtubeId: "36YnV9STBqc",
    youtubeUrl: "https://music.youtube.com/search?q=hip+hop+gym+workout+motivation+trap",
    artists: "Travis Scott, Eminem, DMX, Pop Smoke, 21 Savage",
  },
  {
    id: "desi-south-bass",
    category: "desi",
    title: "Desi & South Bass",
    description: "High-energy Indian remixes and South cinema hype tracks.",
    bpm: "135–150 BPM",
    duration: "2 hr 40 min",
    tracksCount: "48 songs",
    tint: "#78350f",
    coverImage: gymImg6,
    spotifyId: "37i9dQZF1DX89tqXwB6z5g",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX89tqXwB6z5g",
    youtubeId: "hT_nvWreIhg",
    youtubeUrl: "https://music.youtube.com/search?q=desi+gym+workout+bass+remix",
    artists: "Anirudh, Bloodywood, DIVINE, Nucleya, Ravi Basrur",
  },
  {
    id: "cool-down-mobility",
    category: "cooldown",
    title: "Cool-Down & Recovery",
    description: "Calm lo-fi and ambient beats for stretching and post-workout shakes.",
    bpm: "82–96 BPM",
    duration: "2 hr 15 min",
    tracksCount: "45 songs",
    tint: "#4c1d95",
    coverImage: gymImg7,
    spotifyId: "37i9dQZF1DX4WYpdgoIcn6",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6",
    youtubeId: "5qap5aO4i9A",
    youtubeUrl: "https://music.youtube.com/search?q=lofi+workout+cool+down+stretch",
    artists: "Kupla, Idealism, Kavv, Jinsang",
  },
];

const TOP_TRACKS: TrackRow[] = [
  {
    id: "t1",
    title: "Sahara",
    artist: "Hensonn",
    vibe: "Strength",
    bpm: "160",
    coverImage: gymImg2,
    targetPlaylistId: "beast-mode-phonk",
  },
  {
    id: "t2",
    title: "Losing It",
    artist: "FISHER",
    vibe: "Cardio",
    bpm: "126",
    coverImage: gymImg4,
    targetPlaylistId: "cardio-hiit-rush",
  },
  {
    id: "t3",
    title: "Till I Collapse",
    artist: "Eminem ft. Nate Dogg",
    vibe: "Hip-Hop",
    bpm: "171",
    coverImage: gymImg1,
    targetPlaylistId: "gym-floor-hiphop",
  },
  {
    id: "t4",
    title: "Metamorphosis",
    artist: "INTERWORLD",
    vibe: "Strength",
    bpm: "165",
    coverImage: gymFacilityPhoto,
    targetPlaylistId: "beast-mode-phonk",
  },
  {
    id: "t5",
    title: "KGF Monster Bass Edit",
    artist: "Ravi Basrur",
    vibe: "Desi Bass",
    bpm: "142",
    coverImage: gymImg6,
    targetPlaylistId: "desi-south-bass",
  },
  {
    id: "t6",
    title: "Can't Be Touched",
    artist: "Roy Jones Jr.",
    vibe: "Cardio",
    bpm: "145",
    coverImage: gymImg5,
    targetPlaylistId: "cardio-hiit-rush",
  },
  {
    id: "t7",
    title: "Bones",
    artist: "Imagine Dragons",
    vibe: "Hip-Hop",
    bpm: "114",
    coverImage: gymImg3,
    targetPlaylistId: "gym-floor-hiphop",
  },
  {
    id: "t8",
    title: "Aarambh Hai Prachand",
    artist: "Piyush Mishra (Bass Edit)",
    vibe: "Desi Bass",
    bpm: "138",
    coverImage: gymImg6,
    targetPlaylistId: "desi-south-bass",
  },
  {
    id: "t9",
    title: "Midnight City",
    artist: "M83",
    vibe: "Recovery",
    bpm: "105",
    coverImage: gymImg7,
    targetPlaylistId: "cool-down-mobility",
  },
];

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
function MusicHubContent() {
  const c = useC();
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [platform, setPlatform] = useState<"spotify" | "youtube">("spotify");
  const [activeCategory, setActiveCategory] = useState<PlaylistCategory>("all");
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist>(PLAYLISTS[0]);
  const [query, setQuery] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  // Song request state
  const [reqBranch, setReqBranch] = useState<"deralakatte" | "kavoor">("deralakatte");
  const [reqSong, setReqSong] = useState("");
  const [reqArtist, setReqArtist] = useState("");
  const [reqTime, setReqTime] = useState("Evening (5 PM – 8 PM)");
  const [reqSent, setReqSent] = useState(false);

  useEffect(() => {
    document.title = "AB Music Hub | Workout Playlists";
  }, []);

  const filteredPlaylists =
    activeCategory === "all" ? PLAYLISTS : PLAYLISTS.filter((p) => p.category === activeCategory);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredTracks = TOP_TRACKS.filter(
    (t) =>
      !normalizedQuery ||
      t.title.toLowerCase().includes(normalizedQuery) ||
      t.artist.toLowerCase().includes(normalizedQuery) ||
      t.vibe.toLowerCase().includes(normalizedQuery),
  );

  const handleSelectPlaylist = (playlist: Playlist) => {
    setSelectedPlaylist(playlist);
    const playerEl = document.getElementById("now-playing-header");
    if (playerEl) playerEl.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleQuickRequest = (track: TrackRow) => {
    setReqSong(track.title);
    setReqArtist(track.artist);
    document.getElementById("request-song")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSongRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqSong.trim()) return;

    const branchPhone = reqBranch === "kavoor" ? "918431293951" : "917019844639";
    const branchName = reqBranch === "kavoor" ? "Kavoor Branch" : "Deralakatte Branch";
    const text = `AB Fitness Song Request%0A%0ABranch: ${encodeURIComponent(
      branchName,
    )}%0ASong: ${encodeURIComponent(reqSong)}%0AArtist: ${encodeURIComponent(
      reqArtist || "Not specified",
    )}%0ASlot: ${encodeURIComponent(reqTime)}`;

    window.open(`https://wa.me/${branchPhone}?text=${text}`, "_blank", "noopener,noreferrer");
    setReqSent(true);
    setTimeout(() => setReqSent(false), 4000);
  };

  const externalUrl =
    platform === "spotify" ? selectedPlaylist.spotifyUrl : selectedPlaylist.youtubeUrl;

  return (
    <div
      className="min-h-screen w-full"
      style={{ background: c.bg, color: c.text, fontFamily: "Inter, sans-serif" }}
    >
      {/* ─── TOP BAR ───────────────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-40 h-16 px-4 sm:px-6 flex items-center justify-between gap-4"
        style={{
          background: c.isDark ? "rgba(0,0,0,0.88)" : "rgba(244,244,245,0.92)",
          backdropFilter: "blur(16px)",
          borderBottom: `1px solid ${c.border}`,
        }}
      >
        <button
          type="button"
          onClick={() => navigate("/deralakatte")}
          className="flex items-center gap-2.5 shrink-0 cursor-pointer bg-transparent border-0"
          style={{ color: c.text }}
        >
          <img
            src={logoImg}
            alt="AB Fitness Hub"
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="font-bold text-[15px] tracking-tight whitespace-nowrap">
            AB Music
          </span>
        </button>

        {/* Center Search (Spotify-style pill) */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: c.muted }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tracks, artists or vibe"
              className="w-full h-10 pl-10 pr-4 rounded-full text-[13px] outline-none transition-colors"
              style={{
                background: c.inputBg,
                color: c.text,
                border: `1px solid ${c.border}`,
              }}
            />
          </div>
        </div>

        {/* Right nav links */}
        <nav className="hidden lg:flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => navigate("/deralakatte")}
            className="text-[13px] font-medium whitespace-nowrap cursor-pointer bg-transparent border-0 transition-opacity hover:opacity-100 opacity-75"
            style={{ color: c.text }}
          >
            Deralakatte
          </button>
          <button
            type="button"
            onClick={() => navigate("/kavoor")}
            className="text-[13px] font-medium whitespace-nowrap cursor-pointer bg-transparent border-0 transition-opacity hover:opacity-100 opacity-75"
            style={{ color: c.text }}
          >
            Kavoor
          </button>
          <button
            type="button"
            onClick={() => navigate("/protein-hub")}
            className="text-[13px] font-medium whitespace-nowrap cursor-pointer bg-transparent border-0 transition-opacity hover:opacity-100 opacity-75"
            style={{ color: c.text }}
          >
            Protein Hub
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center cursor-pointer transition-colors"
            style={{ background: c.chipBg, color: c.text }}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>

        {/* Mobile actions */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggle}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center cursor-pointer"
            style={{ background: c.chipBg, color: c.text }}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center cursor-pointer"
            style={{ background: c.chipBg, color: c.text }}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden px-4 py-4 flex flex-col gap-2"
          style={{ background: c.panel, borderBottom: `1px solid ${c.border}` }}
        >
          <div className="relative mb-2">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: c.muted }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tracks or artists"
              className="w-full h-10 pl-10 pr-4 rounded-full text-[13px] outline-none"
              style={{ background: c.inputBg, color: c.text }}
            />
          </div>
          {[
            { label: "Deralakatte Branch", path: "/deralakatte" },
            { label: "Kavoor Branch", path: "/kavoor" },
            { label: "Protein Hub", path: "/protein-hub" },
          ].map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate(item.path);
              }}
              className="text-left px-3 py-2.5 rounded-lg text-[14px] font-medium cursor-pointer bg-transparent border-0"
              style={{ color: c.text }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* ─── SPOTIFY TWO-COLUMN SHELL ──────────────────────────────────────── */}
      <div className="max-w-[1440px] mx-auto p-2 sm:p-3 lg:p-4 grid lg:grid-cols-[280px_1fr] gap-3">
        {/* LEFT SIDEBAR: Your Library */}
        <aside
          className="hidden lg:flex flex-col rounded-xl p-3 sticky top-[76px] h-[calc(100vh-92px)] overflow-hidden"
          style={{ background: c.panel, border: c.isDark ? "none" : `1px solid ${c.border}` }}
        >
          <div className="flex items-center gap-2.5 px-2 pt-1 pb-3">
            <ListMusic size={20} style={{ color: c.muted }} />
            <span className="text-[14px] font-bold" style={{ color: c.muted }}>
              Your Library
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1 pr-1">
            {PLAYLISTS.map((pl) => {
              const active = pl.id === selectedPlaylist.id;
              return (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => handleSelectPlaylist(pl)}
                  className="w-full flex items-center gap-3 p-2 rounded-lg text-left transition-colors cursor-pointer"
                  style={{
                    background: active ? c.cardHover : "transparent",
                  }}
                >
                  <img
                    src={pl.coverImage}
                    alt={pl.title}
                    className="w-12 h-12 rounded-md object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div
                      className="text-[14px] font-semibold truncate"
                      style={{ color: active ? c.accent : c.text }}
                    >
                      {pl.title}
                    </div>
                    <div className="text-[12px] truncate mt-0.5" style={{ color: c.muted }}>
                      Playlist · {pl.tracksCount}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-3 mt-2" style={{ borderTop: `1px solid ${c.border}` }}>
            <button
              type="button"
              onClick={() =>
                document.getElementById("request-song")?.scrollIntoView({ behavior: "smooth" })
              }
              className="w-full flex items-center justify-center gap-2 h-10 rounded-full text-[13px] font-semibold cursor-pointer transition-opacity hover:opacity-90"
              style={{ background: c.chipBg, color: c.text }}
            >
              <Plus size={16} /> Request a song
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT PANEL */}
        <main
          className="rounded-xl overflow-hidden min-w-0"
          style={{ background: c.panel, border: c.isDark ? "none" : `1px solid ${c.border}` }}
        >
          {/* ─── SPOTIFY PLAYLIST HEADER ───────────────────────────────────── */}
          <section
            id="now-playing-header"
            className="p-6 sm:p-8 scroll-mt-20"
            style={{
              background: c.isDark
                ? `linear-gradient(180deg, ${selectedPlaylist.tint}cc 0%, ${c.panel} 100%)`
                : `linear-gradient(180deg, ${selectedPlaylist.tint}22 0%, ${c.panel} 100%)`,
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-end gap-6">
              <img
                src={selectedPlaylist.coverImage}
                alt={selectedPlaylist.title}
                className="w-40 h-40 sm:w-52 sm:h-52 rounded-md object-cover shrink-0 shadow-2xl"
              />
              <div className="min-w-0">
                <div
                  className="text-[12px] font-semibold mb-2"
                  style={{ color: c.isDark ? "rgba(255,255,255,0.85)" : c.muted }}
                >
                  Playlist
                </div>
                <h1
                  className="font-black tracking-tight leading-[1.05] mb-3"
                  style={{ fontSize: "clamp(2rem, 5vw, 3.6rem)", color: c.text }}
                >
                  {selectedPlaylist.title}
                </h1>
                <p
                  className="text-[14px] max-w-xl mb-3"
                  style={{ color: c.isDark ? "rgba(255,255,255,0.75)" : c.muted }}
                >
                  {selectedPlaylist.description}
                </p>
                <div
                  className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]"
                  style={{ color: c.isDark ? "rgba(255,255,255,0.82)" : c.muted }}
                >
                  <span className="font-bold" style={{ color: c.text }}>
                    AB Fitness Hub
                  </span>
                  <span>·</span>
                  <span>{selectedPlaylist.tracksCount}</span>
                  <span>·</span>
                  <span>{selectedPlaylist.duration}</span>
                  <span>·</span>
                  <span>{selectedPlaylist.bpm}</span>
                </div>
              </div>
            </div>

            {/* Action Row (Spotify Play button + Platform toggle + Share) */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${selectedPlaylist.title} on ${platform === "spotify" ? "Spotify" : "YouTube"}`}
                className="w-14 h-14 rounded-full inline-flex items-center justify-center transition-transform duration-150 hover:scale-105 shadow-lg"
                style={{ background: c.accent, color: c.isDark ? "#000" : "#fff" }}
              >
                <Play size={24} fill="currentColor" className="ml-0.5" />
              </a>

              {/* Minimal Spotify / YouTube segmented switcher */}
              <div
                className="inline-flex p-1 rounded-full"
                style={{ background: c.chipBg }}
              >
                <button
                  type="button"
                  onClick={() => setPlatform("spotify")}
                  className="px-4 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer transition-colors"
                  style={{
                    background: platform === "spotify" ? c.chipActiveBg : "transparent",
                    color: platform === "spotify" ? c.chipActiveText : c.muted,
                  }}
                >
                  Spotify
                </button>
                <button
                  type="button"
                  onClick={() => setPlatform("youtube")}
                  className="px-4 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer transition-colors"
                  style={{
                    background: platform === "youtube" ? c.chipActiveBg : "transparent",
                    color: platform === "youtube" ? c.chipActiveText : c.muted,
                  }}
                >
                  YouTube
                </button>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-medium cursor-pointer transition-colors"
                style={{ background: c.chipBg, color: c.text }}
              >
                {copiedLink ? <Check size={14} style={{ color: c.accent }} /> : <Share2 size={14} />}
                {copiedLink ? "Copied" : "Share"}
              </button>

              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium transition-opacity hover:opacity-100 opacity-75"
                style={{ color: c.text }}
              >
                Open in {platform === "spotify" ? "Spotify" : "YouTube"}
                <ExternalLink size={13} />
              </a>
            </div>
          </section>

          {/* ─── EMBEDDED PLAYER ───────────────────────────────────────────── */}
          <section className="px-6 sm:px-8 pb-8">
            <div
              className="rounded-xl overflow-hidden"
              style={{
                background: c.isDark ? "#000" : c.card,
                border: `1px solid ${c.border}`,
              }}
            >
              {platform === "spotify" ? (
                <iframe
                  title={`Spotify - ${selectedPlaylist.title}`}
                  src={`https://open.spotify.com/embed/playlist/${selectedPlaylist.spotifyId}?utm_source=generator&theme=${c.isDark ? "0" : "1"}`}
                  width="100%"
                  height="352"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="w-full border-0 block"
                />
              ) : (
                <div className="relative w-full aspect-video max-h-[420px]">
                  <iframe
                    title={`YouTube - ${selectedPlaylist.title}`}
                    src={`https://www.youtube-nocookie.com/embed/${selectedPlaylist.youtubeId}?autoplay=0&rel=0`}
                    className="w-full h-full border-0 block"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          </section>

          {/* ─── PLAYLIST SHELF (SPOTIFY HOME GRID) ────────────────────────── */}
          <section className="px-6 sm:px-8 pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <h2 className="text-[22px] font-bold tracking-tight" style={{ color: c.text }}>
                Workout playlists
              </h2>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className="px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
                      style={{
                        background: active ? c.chipActiveBg : c.chipBg,
                        color: active ? c.chipActiveText : c.text,
                      }}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
              {filteredPlaylists.map((pl) => {
                const isSelected = pl.id === selectedPlaylist.id;
                return (
                  <button
                    key={pl.id}
                    type="button"
                    onClick={() => handleSelectPlaylist(pl)}
                    className="group text-left p-3.5 rounded-lg transition-colors duration-200 cursor-pointer"
                    style={{
                      background: isSelected ? c.cardHover : c.card,
                      border: `1px solid ${isSelected ? `${c.accent}55` : "transparent"}`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = c.cardHover;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = isSelected ? c.cardHover : c.card;
                    }}
                  >
                    <div className="relative mb-3">
                      <img
                        src={pl.coverImage}
                        alt={pl.title}
                        className="w-full aspect-square rounded-md object-cover shadow-md block"
                      />
                      <span
                        className="absolute right-2 bottom-2 w-11 h-11 rounded-full flex items-center justify-center shadow-xl transition-all duration-200 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
                        style={{ background: c.accent, color: c.isDark ? "#000" : "#fff" }}
                      >
                        <Play size={18} fill="currentColor" className="ml-0.5" />
                      </span>
                    </div>
                    <div className="text-[14px] font-bold truncate" style={{ color: c.text }}>
                      {pl.title}
                    </div>
                    <div
                      className="text-[12px] mt-1 line-clamp-2 leading-relaxed"
                      style={{ color: c.muted }}
                    >
                      {pl.description}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ─── POPULAR GYM TRACKS TABLE ──────────────────────────────────── */}
          <section className="px-6 sm:px-8 pb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[22px] font-bold tracking-tight" style={{ color: c.text }}>
                Popular on the floor
              </h2>
              <span className="text-[12px]" style={{ color: c.muted }}>
                Tap + to request on gym speakers
              </span>
            </div>

            <div className="overflow-x-auto">
              {/* Table header */}
              <div
                className="grid grid-cols-[32px_1fr_auto_auto] sm:grid-cols-[40px_1.8fr_1fr_80px_48px] items-center gap-3 px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: c.subdued, borderBottom: `1px solid ${c.border}` }}
              >
                <span className="text-center">#</span>
                <span>Title</span>
                <span className="hidden sm:block">Vibe</span>
                <span className="flex items-center gap-1 justify-end">
                  <Clock size={12} /> BPM
                </span>
                <span className="text-right sr-only sm:not-sr-only">Add</span>
              </div>

              {/* Rows */}
              <div className="mt-1">
                {filteredTracks.length === 0 ? (
                  <div className="py-10 text-center text-[13px]" style={{ color: c.muted }}>
                    No tracks match "{query}".
                  </div>
                ) : (
                  filteredTracks.map((track, idx) => (
                    <div
                      key={track.id}
                      onClick={() => {
                        const pl = PLAYLISTS.find((p) => p.id === track.targetPlaylistId);
                        if (pl) handleSelectPlaylist(pl);
                      }}
                      className="grid grid-cols-[32px_1fr_auto_auto] sm:grid-cols-[40px_1.8fr_1fr_80px_48px] items-center gap-3 px-3 py-2.5 rounded-md transition-colors cursor-pointer group"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = c.cardHover;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                      }}
                    >
                      <span
                        className="text-center text-[13px] tabular-nums"
                        style={{ color: c.muted }}
                      >
                        {idx + 1}
                      </span>

                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={track.coverImage}
                          alt={track.title}
                          className="w-10 h-10 rounded object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-[14px] font-medium truncate" style={{ color: c.text }}>
                            {track.title}
                          </div>
                          <div className="text-[12px] truncate" style={{ color: c.muted }}>
                            {track.artist}
                          </div>
                        </div>
                      </div>

                      <span
                        className="hidden sm:block text-[13px] truncate"
                        style={{ color: c.muted }}
                      >
                        {track.vibe}
                      </span>

                      <span
                        className="text-[13px] tabular-nums text-right"
                        style={{ color: c.muted }}
                      >
                        {track.bpm}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuickRequest(track);
                        }}
                        title={`Request ${track.title}`}
                        aria-label={`Request ${track.title}`}
                        className="w-8 h-8 rounded-full inline-flex items-center justify-center justify-self-end cursor-pointer transition-colors"
                        style={{ color: c.muted }}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>

          {/* ─── REQUEST A SONG (MINIMAL FORM) ─────────────────────────────── */}
          <section
            id="request-song"
            className="px-6 sm:px-8 pb-10 scroll-mt-20"
          >
            <div
              className="rounded-xl p-6 sm:p-8"
              style={{ background: c.card, border: `1px solid ${c.border}` }}
            >
              <div className="max-w-2xl">
                <h2 className="text-[20px] font-bold tracking-tight" style={{ color: c.text }}>
                  Request a song for the gym floor
                </h2>
                <p className="text-[13px] mt-1 mb-6" style={{ color: c.muted }}>
                  Send your track straight to the branch desk on WhatsApp.
                </p>

                <form onSubmit={handleSongRequestSubmit} className="space-y-4">
                  {/* Branch toggle */}
                  <div className="inline-flex p-1 rounded-full" style={{ background: c.chipBg }}>
                    {(["deralakatte", "kavoor"] as const).map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setReqBranch(b)}
                        className="px-4 py-1.5 rounded-full text-[12px] font-semibold capitalize cursor-pointer transition-colors"
                        style={{
                          background: reqBranch === b ? c.chipActiveBg : "transparent",
                          color: reqBranch === b ? c.chipActiveText : c.muted,
                        }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={reqSong}
                      onChange={(e) => setReqSong(e.target.value)}
                      placeholder="Song name"
                      className="h-11 px-4 rounded-lg text-[13px] outline-none"
                      style={{
                        background: c.inputBg,
                        color: c.text,
                        border: `1px solid ${c.border}`,
                      }}
                    />
                    <input
                      type="text"
                      value={reqArtist}
                      onChange={(e) => setReqArtist(e.target.value)}
                      placeholder="Artist (optional)"
                      className="h-11 px-4 rounded-lg text-[13px] outline-none"
                      style={{
                        background: c.inputBg,
                        color: c.text,
                        border: `1px solid ${c.border}`,
                      }}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                    <select
                      value={reqTime}
                      onChange={(e) => setReqTime(e.target.value)}
                      className="h-11 px-4 rounded-lg text-[13px] outline-none flex-1"
                      style={{
                        background: c.inputBg,
                        color: c.text,
                        border: `1px solid ${c.border}`,
                      }}
                    >
                      <option>Morning (5:30 AM – 10 AM)</option>
                      <option>Midday (10 AM – 5 PM)</option>
                      <option>Evening (5 PM – 8 PM)</option>
                      <option>Night (8 PM – 10 PM)</option>
                    </select>

                    <button
                      type="submit"
                      className="h-11 px-6 rounded-full inline-flex items-center justify-center gap-2 text-[13px] font-bold cursor-pointer transition-transform hover:scale-[1.02] shrink-0"
                      style={{ background: c.accent, color: c.isDark ? "#000" : "#fff" }}
                    >
                      {reqSent ? <Check size={16} /> : <MessageCircle size={16} />}
                      {reqSent ? "Opened WhatsApp" : "Send Request"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>

          {/* ─── FOOTER ────────────────────────────────────────────────────── */}
          <footer
            className="px-6 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-[12px]"
            style={{ borderTop: `1px solid ${c.border}`, color: c.muted }}
          >
            <span>AB Fitness Hub · Music Hub</span>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => navigate("/deralakatte")}
                className="cursor-pointer bg-transparent border-0 hover:underline"
                style={{ color: c.muted }}
              >
                Deralakatte
              </button>
              <button
                type="button"
                onClick={() => navigate("/kavoor")}
                className="cursor-pointer bg-transparent border-0 hover:underline"
                style={{ color: c.muted }}
              >
                Kavoor
              </button>
              <button
                type="button"
                onClick={() => navigate("/protein-hub")}
                className="cursor-pointer bg-transparent border-0 hover:underline"
                style={{ color: c.muted }}
              >
                Protein Hub
              </button>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default function MusicHubPage() {
  return (
    <ThemeProvider>
      <MusicHubContent />
    </ThemeProvider>
  );
}
