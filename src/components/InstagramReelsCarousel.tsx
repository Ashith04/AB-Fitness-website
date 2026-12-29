import { useState, useEffect, useRef, useCallback } from "react";
import {
  Play,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  X,
  Film,
  ExternalLink,
} from "lucide-react";

function InstagramGlyph({
  size = 14,
  color = "currentColor",
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none" />
    </svg>
  );
}

export interface ReelItem {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  duration: string;
  instagramUrl?: string;
}

interface InstagramReelsCarouselProps {
  reels: ReelItem[];
  handle: string;
  instagramUrl: string;
  isDark: boolean;
  orange: string;
  bg: string;
  card: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  logoSrc?: string;
}

const IG_GRADIENT =
  "linear-gradient(135deg, #feda75 0%, #fa7e1e 25%, #d62976 55%, #962fbf 80%, #4f5bd5 100%)";

const BASE_OMEGA = (Math.PI * 2) / 28;

function normalizeAngle(a: number): number {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}

function getFrontSlot(phase: number, slotCount: number, stepAngle: number): number {
  let bestIdx = 0;
  let bestCos = -Infinity;
  for (let i = 0; i < slotCount; i++) {
    const c = Math.cos(i * stepAngle + phase);
    if (c > bestCos) {
      bestCos = c;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export default function InstagramReelsCarousel({
  reels,
  handle,
  instagramUrl,
  isDark,
  orange,
  bg,
  card,
  text,
  muted,
  border,
  logoSrc,
}: InstagramReelsCarouselProps) {
  // Use unique 1:1 slots when 4+ reels exist, otherwise repeat smoothly to fill a 6-card circle
  const slotCount = reels.length >= 4 ? reels.length : 6;
  const stepAngle = (Math.PI * 2) / slotCount;
  const slots: Array<ReelItem & { slotIndex: number; reelIndex: number }> = Array.from(
    { length: slotCount },
    (_, slotIndex) => {
      const reelIndex = slotIndex % reels.length;
      return {
        ...reels[reelIndex],
        slotIndex,
        reelIndex,
      };
    },
  );

  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const lightboxVideoRef = useRef<HTMLVideoElement | null>(null);

  // Animation refs (mutated at 60fps without React re-renders)
  const phaseRef = useRef<number>(0);
  const targetPhaseRef = useRef<number | null>(null);
  const isHoveredRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartPhaseRef = useRef<number>(0);
  const dragMovedRef = useRef<boolean>(false);
  const isVisibleRef = useRef<boolean>(true);
  const lightboxOpenRef = useRef<boolean>(false);
  const reducedMotionRef = useRef<boolean>(false);
  const lastActiveRef = useRef<number>(0);
  const metricsRef = useRef<{ radiusX: number; arcDrop: number; cardW: number }>({
    radiusX: 340,
    arcDrop: 38,
    cardW: 256,
  });

  const [activeSlot, setActiveSlot] = useState<number>(0);
  const [stageHeight, setStageHeight] = useState<number>(520);
  const [cardWidth, setCardWidth] = useState<number>(256);

  // Lightbox state
  const [lightboxReelIdx, setLightboxReelIdx] = useState<number | null>(null);
  const [lbPlaying, setLbPlaying] = useState<boolean>(true);
  const [lbMuted, setLbMuted] = useState<boolean>(false);
  const [lbProgress, setLbProgress] = useState<number>(0);
  const [lbTime, setLbTime] = useState<{ cur: number; dur: number }>({ cur: 0, dur: 0 });

  useEffect(() => {
    lightboxOpenRef.current = lightboxReelIdx !== null;
  }, [lightboxReelIdx]);

  // Apply 3D circular transforms directly to each card element
  const applyTransforms = useCallback(() => {
    const { radiusX, arcDrop } = metricsRef.current;
    const phase = phaseRef.current;
    for (let i = 0; i < slotCount; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const theta = i * stepAngle + phase;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);
      const depth = (cosT + 1) / 2; // 0 (back) -> 1 (front)

      const x = sinT * radiusX;
      // Front card sits proud/low, side & back cards arc gracefully upward in a circle
      const y = (1 - cosT) * -arcDrop * 0.55 + (cosT < 0 ? -12 : 0);
      const scale = 0.62 + 0.38 * depth;
      const rotateY = -sinT * 24;
      const opacity = 0.24 + 0.76 * Math.pow(depth, 1.35);
      const zIndex = Math.round(depth * 100);

      el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) perspective(1100px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);
      el.style.filter = depth > 0.85 ? "none" : `brightness(${(0.62 + depth * 0.38).toFixed(2)})`;
    }
  }, [slotCount, stepAngle]);

  // Responsive sizing
  useEffect(() => {
    const updateMetrics = () => {
      const w = stageRef.current?.clientWidth ?? window.innerWidth;
      let cW = 252;
      let rX = 360;
      let drop = 42;
      if (w < 440) {
        cW = Math.min(212, Math.max(176, Math.round(w * 0.58)));
        rX = Math.max(122, Math.round(w * 0.39));
        drop = 22;
      } else if (w < 768) {
        cW = 224;
        rX = Math.round(w * 0.37);
        drop = 30;
      } else if (w < 1080) {
        cW = 240;
        rX = Math.round(w * 0.34);
        drop = 36;
      } else {
        cW = 264;
        rX = Math.min(430, Math.round(w * 0.33));
        drop = 44;
      }
      const cardH = Math.round((cW * 16) / 9);
      metricsRef.current = { radiusX: rX, arcDrop: drop, cardW: cW };
      setCardWidth(cW);
      setStageHeight(cardH + 92);
      applyTransforms();
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, [applyTransforms]);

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

  // Track visibility so offscreen animation & video decoding stay idle
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        const activeVid = videoRefs.current[lastActiveRef.current];
        if (!entry.isIntersecting || lightboxOpenRef.current) {
          videoRefs.current.forEach((v) => v?.pause());
        } else if (activeVid) {
          activeVid.play().catch(() => {});
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Main 60fps circular rotation loop
  useEffect(() => {
    let rafId = 0;
    let prevTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      if (targetPhaseRef.current !== null && !isDraggingRef.current) {
        // Shortest-arc easing toward requested target slot
        const diff = targetPhaseRef.current - phaseRef.current;
        if (Math.abs(diff) < 0.004) {
          phaseRef.current = targetPhaseRef.current;
          targetPhaseRef.current = null;
        } else {
          phaseRef.current += diff * Math.min(1, dt * 7.5);
        }
      } else if (
        !isDraggingRef.current &&
        !isHoveredRef.current &&
        !lightboxOpenRef.current &&
        isVisibleRef.current &&
        !reducedMotionRef.current &&
        document.visibilityState === "visible"
      ) {
        // Continuous smooth circular glide
        phaseRef.current -= BASE_OMEGA * dt;
      }

      applyTransforms();

      const front = getFrontSlot(phaseRef.current, slotCount, stepAngle);
      if (front !== lastActiveRef.current) {
        lastActiveRef.current = front;
        setActiveSlot(front);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTransforms, slotCount, stepAngle]);

  // Play only the front-most card's video inline (keeps GPU/CPU super light)
  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === activeSlot && isVisibleRef.current && lightboxReelIdx === null) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeSlot, lightboxReelIdx]);

  // Rotate smoothly to bring a given slot index to the front
  const rotateToSlot = useCallback(
    (slotIndex: number) => {
      const desiredMod = normalizeAngle(-slotIndex * stepAngle);
      const current = phaseRef.current;
      const currentMod = normalizeAngle(current);
      let delta = desiredMod - currentMod;
      if (delta > Math.PI) delta -= Math.PI * 2;
      if (delta < -Math.PI) delta += Math.PI * 2;
      targetPhaseRef.current = current + delta;
    },
    [stepAngle],
  );

  const stepSlot = useCallback(
    (direction: 1 | -1) => {
      const next = (lastActiveRef.current + direction + slotCount) % slotCount;
      rotateToSlot(next);
    },
    [rotateToSlot, slotCount],
  );

  // Pointer drag handlers for tactile circle spinning
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartPhaseRef.current = phaseRef.current;
    targetPhaseRef.current = null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) dragMovedRef.current = true;
    const sensitivity = metricsRef.current.radiusX * 1.45;
    phaseRef.current = dragStartPhaseRef.current + dx / sensitivity;
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
  };

  const handleCardClick = (slotIndex: number, reelIndex: number) => {
    if (dragMovedRef.current) {
      dragMovedRef.current = false;
      return;
    }
    if (slotIndex === activeSlot) {
      // Clicking the front reel opens the full-screen Reels player with sound
      setLightboxReelIdx(reelIndex);
      setLbPlaying(true);
      setLbMuted(false);
      setLbProgress(0);
    } else {
      rotateToSlot(slotIndex);
    }
  };

  // Lightbox keyboard shortcuts & body scroll lock
  useEffect(() => {
    if (lightboxReelIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxReelIdx(null);
      } else if (e.key === "ArrowRight") {
        setLightboxReelIdx((idx) => (idx === null ? null : (idx + 1) % reels.length));
        setLbProgress(0);
        setLbPlaying(true);
      } else if (e.key === "ArrowLeft") {
        setLightboxReelIdx((idx) =>
          idx === null ? null : (idx - 1 + reels.length) % reels.length,
        );
        setLbProgress(0);
        setLbPlaying(true);
      } else if (e.key === " ") {
        e.preventDefault();
        const vid = lightboxVideoRef.current;
        if (!vid) return;
        if (vid.paused) {
          vid.play().catch(() => {});
          setLbPlaying(true);
        } else {
          vid.pause();
          setLbPlaying(false);
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxReelIdx, reels.length]);

  const activeLightboxReel = lightboxReelIdx !== null ? reels[lightboxReelIdx] : null;

  const toggleLightboxPlay = () => {
    const vid = lightboxVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setLbPlaying(true);
    } else {
      vid.pause();
      setLbPlaying(false);
    }
  };

  const toggleLightboxMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = lightboxVideoRef.current;
    const next = !lbMuted;
    setLbMuted(next);
    if (vid) vid.muted = next;
  };

  return (
    <section
      ref={sectionRef}
      id="reels"
      className="relative py-16 md:py-24 overflow-hidden"
      style={{
        background: bg,
        borderTop: `1px solid ${orange}18`,
      }}
    >
      {/* Ambient Radial Halo */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          width: "min(760px, 95vw)",
          height: "min(520px, 70vw)",
          background: isDark
            ? `radial-gradient(ellipse at center, ${orange}1f 0%, #d6297614 42%, transparent 72%)`
            : `radial-gradient(ellipse at center, ${orange}16 0%, #d629760d 45%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8 md:mb-10">
          {/* Instagram Profile Ring Pill */}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full mb-4 transition-transform duration-300 hover:scale-105"
            style={{
              background: isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)"}`,
              boxShadow: isDark ? "0 6px 24px rgba(0,0,0,0.35)" : "0 4px 16px rgba(0,0,0,0.06)",
            }}
          >
            <span
              className="w-7 h-7 rounded-full p-[2px] flex items-center justify-center ig-ring-spin shrink-0"
              style={{ background: IG_GRADIENT }}
            >
              <span
                className="w-full h-full rounded-full flex items-center justify-center overflow-hidden"
                style={{ background: isDark ? "#0d0d0d" : "#fff" }}
              >
                {logoSrc ? (
                  <img
                    src={logoSrc}
                    alt={handle}
                    className="w-full h-full object-cover rounded-full ig-ring-counter"
                  />
                ) : (
                  <InstagramGlyph size={13} color={orange} className="ig-ring-counter" />
                )}
              </span>
            </span>
            <span
              className="text-[11px] font-bold uppercase tracking-[0.14em]"
              style={{ color: text }}
            >
              @{handle}
            </span>
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
              style={{ background: IG_GRADIENT }}
            >
              <Film size={10} /> Reels
            </span>
          </a>

          <h2
            className="font-black uppercase leading-none tracking-tight"
            style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)",
              color: text,
            }}
          >
            Watch Our{" "}
            <span
              style={{
                background: `linear-gradient(135deg, ${orange}, #d62976)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Instagram Reels
            </span>
          </h2>
          <p
            className="mt-3 text-[14px] font-light max-w-lg mx-auto leading-relaxed"
            style={{ color: muted }}
          >
            Real energy straight from the gym floor. Hover or drag to spin the reel circle — tap the
            center reel to watch full screen with sound.
          </p>
        </div>

        {/* Circular 3D Orbit Stage */}
        <div
          ref={stageRef}
          className="relative w-full mx-auto select-none touch-pan-y cursor-grab active:cursor-grabbing"
          style={{ height: `${stageHeight}px` }}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
            isDraggingRef.current = false;
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {/* Decorative Elliptical Orbit Guide Ring (echoes the circular motion path) */}
          <div
            className="pointer-events-none absolute left-1/2 bottom-10 -translate-x-1/2"
            style={{
              width: "min(860px, 94%)",
              height: "110px",
              borderRadius: "50%",
              border: `1.5px dashed ${isDark ? "rgba(255,72,0,0.34)" : "rgba(217,60,8,0.28)"}`,
              boxShadow: isDark
                ? `0 0 40px ${orange}18, inset 0 0 30px ${orange}0e`
                : `0 8px 28px ${orange}12`,
            }}
          />
          <div
            className="pointer-events-none absolute left-1/2 bottom-12 -translate-x-1/2"
            style={{
              width: "min(620px, 72%)",
              height: "74px",
              borderRadius: "50%",
              border: `1px solid ${isDark ? "rgba(214,41,118,0.24)" : "rgba(214,41,118,0.2)"}`,
            }}
          />

          {/* Side Prev / Next Floating Controls */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepSlot(-1);
            }}
            aria-label="Previous reel"
            className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 z-[120] w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
            style={{
              background: isDark ? "rgba(18,18,18,0.88)" : "rgba(255,255,255,0.94)",
              color: text,
              border: `1.5px solid ${orange}55`,
              boxShadow: isDark ? "0 8px 24px rgba(0,0,0,0.65)" : "0 8px 24px rgba(0,0,0,0.14)",
              backdropFilter: "blur(10px)",
            }}
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepSlot(1);
            }}
            aria-label="Next reel"
            className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 z-[120] w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
            style={{
              background: isDark ? "rgba(18,18,18,0.88)" : "rgba(255,255,255,0.94)",
              color: text,
              border: `1.5px solid ${orange}55`,
              boxShadow: isDark ? "0 8px 24px rgba(0,0,0,0.65)" : "0 8px 24px rgba(0,0,0,0.14)",
              backdropFilter: "blur(10px)",
            }}
          >
            <ChevronRight size={20} />
          </button>

          {/* Orbiting Vertical 9:16 Reel Cards */}
          {slots.map((slot, idx) => {
            const isFront = idx === activeSlot;
            return (
              <div
                key={`slot-${slot.slotIndex}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => handleCardClick(slot.slotIndex, slot.reelIndex)}
                className="absolute left-1/2 top-1/2 will-change-transform cursor-pointer group"
                style={{
                  width: `${cardWidth}px`,
                  aspectRatio: "9 / 16",
                  transformOrigin: "center center",
                }}
              >
                {/* Gradient Story-Ring Border on the Active Center Reel */}
                <div
                  className="relative w-full h-full rounded-[26px] p-[2.5px] transition-shadow duration-300"
                  style={{
                    background: isFront
                      ? IG_GRADIENT
                      : isDark
                        ? "rgba(255,255,255,0.12)"
                        : "rgba(0,0,0,0.1)",
                    boxShadow: isFront
                      ? isDark
                        ? `0 22px 58px rgba(0,0,0,0.82), 0 0 38px ${orange}3a`
                        : `0 20px 50px rgba(0,0,0,0.22), 0 0 28px ${orange}2a`
                      : isDark
                        ? "0 12px 30px rgba(0,0,0,0.6)"
                        : "0 10px 26px rgba(0,0,0,0.12)",
                  }}
                >
                  <div className="relative w-full h-full rounded-[23.5px] overflow-hidden bg-black">
                    <video
                      ref={(el) => {
                        videoRefs.current[idx] = el;
                      }}
                      src={slot.src}
                      className="w-full h-full object-cover block pointer-events-none"
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onLoadedData={(e) => {
                        const v = e.currentTarget;
                        if (v.paused && v.currentTime === 0) {
                          try {
                            v.currentTime = 0.1;
                          } catch {
                            /* ignore */
                          }
                        }
                      }}
                    />

                    {/* Top Bar: Duration */}
                    <div
                      className="absolute inset-x-0 top-0 p-3 flex items-center justify-end pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, transparent 100%)",
                      }}
                    >
                      <span className="px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-md text-white/90 text-[10px] font-semibold">
                        {slot.duration}
                      </span>
                    </div>

                    {/* Center Play Prompt on Hover / Front */}
                    <div
                      className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
                        isFront ? "opacity-0 group-hover:opacity-100" : "opacity-65"
                      }`}
                    >
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center text-white backdrop-blur-md shadow-xl transition-transform duration-300 group-hover:scale-110"
                        style={{
                          background: isFront ? `${orange}ee` : "rgba(0,0,0,0.55)",
                          border: "1.5px solid rgba(255,255,255,0.45)",
                          boxShadow: isFront ? `0 0 28px ${orange}aa` : "none",
                        }}
                      >
                        <Play size={22} fill="#fff" className="ml-0.5" />
                      </div>
                    </div>

                    {/* Bottom Info Overlay */}
                    <div
                      className="absolute inset-x-0 bottom-0 pt-14 pb-3.5 px-3.5 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.35) 60%, transparent 100%)",
                      }}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{
                            background: isFront ? "#ff4800" : "rgba(255,255,255,0.5)",
                            boxShadow: isFront ? "0 0 8px #ff4800" : "none",
                          }}
                        />
                        <span className="text-[10px] font-semibold text-white/80 tracking-wide truncate">
                          @{handle}
                        </span>
                      </div>
                      <div className="text-white font-bold text-[13px] sm:text-[14px] leading-tight truncate">
                        {slot.title}
                      </div>
                      <div className="text-white/70 text-[11px] font-light truncate mt-0.5">
                        {slot.subtitle}
                      </div>
                      {isFront && (
                        <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-white/95 bg-white/15 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-full">
                          <Volume2 size={10} /> Tap for sound
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Control Dock: Dots + Pause/Play + Speed + Follow CTA */}
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
          {/* Slot Dot Indicators */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full"
            style={{
              background: card,
              border: `1px solid ${border}`,
              boxShadow: isDark ? "0 6px 20px rgba(0,0,0,0.4)" : "0 4px 14px rgba(0,0,0,0.06)",
            }}
          >
            {slots.map((s) => {
              const active = s.slotIndex === activeSlot;
              return (
                <button
                  key={`dot-${s.slotIndex}`}
                  type="button"
                  onClick={() => rotateToSlot(s.slotIndex)}
                  aria-label={`Focus ${s.title}`}
                  className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: active ? "22px" : "8px",
                    background: active ? orange : isDark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.18)",
                  }}
                />
              );
            })}
          </div>

          {/* Follow on Instagram Button */}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[12px] font-bold text-white transition-all hover:scale-105 shadow-lg"
            style={{
              background: IG_GRADIENT,
              boxShadow: "0 8px 24px rgba(214,41,118,0.28)",
            }}
          >
            <InstagramGlyph size={14} color="#fff" />
            Follow on Instagram
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* Full-Screen Vertical Reels Lightbox Modal */}
      {activeLightboxReel && lightboxReelIdx !== null && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-md"
          onClick={() => setLightboxReelIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxReel.title}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setLightboxReelIdx(null)}
            aria-label="Close reel"
            className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* Prev Reel */}
          {reels.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxReelIdx((lightboxReelIdx - 1 + reels.length) % reels.length);
                setLbProgress(0);
                setLbPlaying(true);
              }}
              aria-label="Previous reel"
              className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Next Reel */}
          {reels.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxReelIdx((lightboxReelIdx + 1) % reels.length);
                setLbProgress(0);
                setLbPlaying(true);
              }}
              aria-label="Next reel"
              className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight size={24} />
            </button>
          )}

          {/* 9:16 Vertical Video Card */}
          <div
            className="relative w-full max-w-[390px] aspect-[9/16] max-h-[88vh] rounded-[28px] overflow-hidden bg-black shadow-2xl border border-white/15"
            onClick={(e) => {
              e.stopPropagation();
              toggleLightboxPlay();
            }}
          >
            <video
              key={activeLightboxReel.id}
              ref={lightboxVideoRef}
              src={activeLightboxReel.src}
              className="w-full h-full object-cover block"
              autoPlay
              loop
              playsInline
              muted={lbMuted}
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (v.duration > 0) {
                  setLbProgress((v.currentTime / v.duration) * 100);
                  setLbTime({ cur: v.currentTime, dur: v.duration });
                }
              }}
            />

            {/* Top Instagram-style Segmented Progress */}
            <div className="absolute top-3 inset-x-3 z-20 flex gap-1.5 pointer-events-none">
              {reels.map((r, i) => (
                <div key={r.id} className="h-[3px] flex-1 rounded-full bg-white/25 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-100"
                    style={{
                      width: i === lightboxReelIdx ? `${lbProgress}%` : i < lightboxReelIdx ? "100%" : "0%",
                      background: IG_GRADIENT,
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Top Handle & Mute Button */}
            <div
              className="absolute top-6 inset-x-0 px-4 py-2 flex items-center justify-between z-20"
              style={{
                background: "linear-gradient(to bottom, rgba(0,0,0,0.45), transparent)",
              }}
            >
              <div className="flex items-center gap-2 pointer-events-none">
                <span
                  className="w-8 h-8 rounded-full p-[1.5px] flex items-center justify-center"
                  style={{ background: IG_GRADIENT }}
                >
                  <span className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                    {logoSrc ? (
                      <img src={logoSrc} alt={handle} className="w-full h-full object-cover" />
                    ) : (
                      <InstagramGlyph size={13} color="#fff" />
                    )}
                  </span>
                </span>
                <div>
                  <div className="text-white text-[12px] font-bold leading-none">@{handle}</div>
                  <div className="text-white/70 text-[10px] mt-0.5">
                    {formatTime(lbTime.cur)} / {formatTime(lbTime.dur) || activeLightboxReel.duration}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={toggleLightboxMute}
                aria-label={lbMuted ? "Unmute video" : "Mute video"}
                className="w-9 h-9 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                {lbMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>

            {/* Center Pause Indicator */}
            {!lbPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/25 pointer-events-none z-10">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl"
                  style={{ background: `${orange}ee` }}
                >
                  <Play size={28} fill="#fff" className="ml-1" />
                </div>
              </div>
            )}

            {/* Bottom Caption & CTA */}
            <div
              className="absolute bottom-0 inset-x-0 pt-16 pb-5 px-4 z-20 flex items-end justify-between gap-3"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 65%, transparent 100%)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <div className="text-white font-bold text-[15px] leading-tight">
                  {activeLightboxReel.title}
                </div>
                <div className="text-white/75 text-[12px] mt-1">
                  {activeLightboxReel.subtitle}
                </div>
              </div>
              <a
                href={activeLightboxReel.instagramUrl || instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-bold text-white transition-transform hover:scale-105"
                style={{ background: IG_GRADIENT }}
              >
                <InstagramGlyph size={12} color="#fff" /> Open IG
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
