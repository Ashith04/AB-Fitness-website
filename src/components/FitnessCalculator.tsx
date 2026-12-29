import { useState, useId } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import reel4Bg from "@/imports/ab_fit_4.mp4";

export type FitnessCalculatorProps = {
  isDark?: boolean;
  onBookTrial?: () => void;
};

type Goal = "fat_loss" | "muscle_gain" | "strength";

const GOAL_OPTIONS: { id: Goal; label: string }[] = [
  { id: "fat_loss", label: "Fat Loss" },
  { id: "muscle_gain", label: "Muscle Gain" },
  { id: "strength", label: "Strength" },
];

export default function FitnessCalculator({ isDark = true, onBookTrial }: FitnessCalculatorProps) {
  const navigate = useNavigate();
  const ageId = useId();
  const heightId = useId();
  const weightId = useId();

  const [gender, setGender] = useState<"male" | "female">("male");
  const [goal, setGoal] = useState<Goal>("muscle_gain");
  const [age, setAge] = useState<number>(25);
  const [height, setHeight] = useState<number>(172); // cm
  const [weight, setWeight] = useState<number>(70); // kg

  // Palette (restrained monochrome + single brand accent)
  const accent = isDark ? "#ff4800" : "#d93c08";
  const surface = isDark ? "#111111" : "#ffffff";
  const subtleBg = isDark ? "#181818" : "#f5f5f5";
  const border = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const trackBg = isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)";
  const text = isDark ? "#f5f5f5" : "#111111";
  const muted = isDark ? "#999999" : "#666666";
  const activeSegBg = isDark ? "#f5f5f5" : "#111111";
  const activeSegText = isDark ? "#111111" : "#ffffff";

  // BMI calculation
  const heightInMeters = height / 100;
  const bmi = Number((weight / (heightInMeters * heightInMeters)).toFixed(1));

  // Category & status dot color
  let category = "Healthy";
  let dotColor = "#16a34a";
  let advice =
    "Solid baseline for lean muscle gain. Prioritize progressive overload and steady daily protein.";

  if (bmi < 18.5) {
    category = "Underweight";
    dotColor = "#0284c7";
    advice =
      "Focus on a gentle calorie surplus, compound strength work, and consistent protein intake.";
  } else if (bmi >= 18.5 && bmi < 25) {
    category = "Optimal";
    dotColor = "#16a34a";
    advice =
      "Solid baseline for lean muscle gain. Prioritize progressive overload and steady daily protein.";
  } else if (bmi >= 25 && bmi < 30) {
    category = "Overweight";
    dotColor = "#d97706";
    advice =
      "Common for muscular frames too. Pair heavy resistance training with structured weekly cardio.";
  } else {
    category = "High";
    dotColor = "#dc2626";
    advice =
      "A guided calorie deficit, resistance training, and regular check-ins will give the best results.";
  }

  // Map BMI (15..38) to 0..100% along the spectrum bar
  const bmiPct = Math.max(0, Math.min(100, ((bmi - 15) / (38 - 15)) * 100));

  // Mifflin-St Jeor BMR & TDEE
  const bmr =
    gender === "male"
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;
  const tdee = Math.round(bmr * 1.45);
  const targetCalories =
    goal === "fat_loss" ? tdee - 450 : goal === "muscle_gain" ? tdee + 350 : tdee;
  const proteinTarget = Math.round(weight * (goal === "muscle_gain" ? 2.0 : 1.8));

  const sliderStyle = (val: number, min: number, max: number) => {
    const pct = ((val - min) / (max - min)) * 100;
    return {
      background: `linear-gradient(to right, ${accent} 0%, ${accent} ${pct}%, ${trackBg} ${pct}%, ${trackBg} 100%)`,
    };
  };

  const handleReset = () => {
    setGender("male");
    setGoal("muscle_gain");
    setAge(25);
    setHeight(172);
    setWeight(70);
  };

  return (
    <div
      className="rounded-[24px] overflow-hidden"
      style={{
        background: surface,
        border: `1px solid ${border}`,
        color: text,
        boxShadow: isDark ? "0 16px 48px rgba(0,0,0,0.45)" : "0 8px 32px rgba(0,0,0,0.05)",
      }}
    >
      {/* Clean Header */}
      <div
        className="px-6 sm:px-10 pt-8 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        style={{ borderBottom: `1px solid ${border}` }}
      >
        <div>
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.22em] mb-2"
            style={{ color: accent }}
          >
            Body Calculator
          </p>
          <h3
            className="text-3xl sm:text-4xl font-black uppercase leading-none tracking-tight"
            style={{ fontFamily: "Barlow Condensed, sans-serif", color: text }}
          >
            Find Your Baseline
          </h3>
          <p className="text-[13px] mt-2" style={{ color: muted }}>
            Estimate your BMI, daily calories, and protein target in seconds.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 text-[12px] font-medium cursor-pointer transition-opacity hover:opacity-100 opacity-65 bg-transparent border-0"
          style={{ color: text }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>

      {/* Two-column Split with Single Hairline Divider */}
      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: Controls */}
        <div className="p-6 sm:p-10 space-y-8">
          {/* Sex + Goal Row */}
          <div className="grid sm:grid-cols-[auto_1fr] gap-5 items-end">
            <div>
              <span
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-2.5"
                style={{ color: muted }}
              >
                Sex
              </span>
              <div
                className="inline-flex p-1 rounded-full"
                style={{ background: subtleBg, border: `1px solid ${border}` }}
              >
                {(["male", "female"] as const).map((g) => {
                  const active = gender === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className="px-4 py-1.5 rounded-full text-[12px] font-semibold capitalize transition-colors cursor-pointer"
                      style={{
                        background: active ? activeSegBg : "transparent",
                        color: active ? activeSegText : muted,
                      }}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-2.5"
                style={{ color: muted }}
              >
                Goal
              </span>
              <div
                className="grid grid-cols-3 p-1 rounded-full"
                style={{ background: subtleBg, border: `1px solid ${border}` }}
              >
                {GOAL_OPTIONS.map((opt) => {
                  const active = goal === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGoal(opt.id)}
                      className="py-1.5 px-2 rounded-full text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
                      style={{
                        background: active ? activeSegBg : "transparent",
                        color: active ? activeSegText : muted,
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Hairline Sliders */}
          <div className="space-y-6 pt-1">
            {/* Height */}
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label
                  htmlFor={heightId}
                  className="text-[12px] font-semibold uppercase tracking-[0.12em]"
                  style={{ color: muted }}
                >
                  Height
                </label>
                <div className="tabular-nums">
                  <span className="text-[19px] font-bold">{height}</span>
                  <span className="text-[12px] ml-1" style={{ color: muted }}>
                    cm · {(height / 30.48).toFixed(1)} ft
                  </span>
                </div>
              </div>
              <input
                id={heightId}
                type="range"
                min={130}
                max={220}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="calc-range"
                style={sliderStyle(height, 130, 220)}
              />
            </div>

            {/* Weight */}
            <div className="pt-5" style={{ borderTop: `1px solid ${border}` }}>
              <div className="flex items-baseline justify-between mb-3">
                <label
                  htmlFor={weightId}
                  className="text-[12px] font-semibold uppercase tracking-[0.12em]"
                  style={{ color: muted }}
                >
                  Weight
                </label>
                <div className="tabular-nums">
                  <span className="text-[19px] font-bold">{weight}</span>
                  <span className="text-[12px] ml-1" style={{ color: muted }}>
                    kg · {Math.round(weight * 2.20462)} lbs
                  </span>
                </div>
              </div>
              <input
                id={weightId}
                type="range"
                min={40}
                max={160}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="calc-range"
                style={sliderStyle(weight, 40, 160)}
              />
            </div>

            {/* Age */}
            <div className="pt-5" style={{ borderTop: `1px solid ${border}` }}>
              <div className="flex items-baseline justify-between mb-3">
                <label
                  htmlFor={ageId}
                  className="text-[12px] font-semibold uppercase tracking-[0.12em]"
                  style={{ color: muted }}
                >
                  Age
                </label>
                <div className="tabular-nums">
                  <span className="text-[19px] font-bold">{age}</span>
                  <span className="text-[12px] ml-1" style={{ color: muted }}>
                    years
                  </span>
                </div>
              </div>
              <input
                id={ageId}
                type="range"
                min={14}
                max={75}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="calc-range"
                style={sliderStyle(age, 14, 75)}
              />
            </div>
          </div>
        </div>

        {/* Right: Clean Results Summary over muted looping Reel 4 */}
        <div
          className="relative p-6 sm:p-10 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l overflow-hidden bg-black"
          style={{
            borderColor: border,
          }}
        >
          {/* Full-bleed muted looping background video (Reel 4) */}
          <video
            src={reel4Bg}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
          />

          {/* Cinematic dark scrim for crisp metric readability */}
          <div
            className="absolute inset-0 z-[1] pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,10,0.64) 0%, rgba(10,10,10,0.58) 45%, rgba(8,8,8,0.84) 100%)",
            }}
          />

          <div className="relative z-10">
            {/* Status line */}
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: "rgba(255,255,255,0.72)" }}
              >
                Body Mass Index
              </span>
              <span
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold"
                style={{ color: "#ffffff" }}
              >
                <span className="w-2 h-2 rounded-full" style={{ background: dotColor }} />
                {category}
              </span>
            </div>

            {/* Hero Metric */}
            <div className="flex items-baseline gap-2 mb-5">
              <span
                className="font-black leading-none tabular-nums"
                style={{
                  fontFamily: "Barlow Condensed, sans-serif",
                  fontSize: "clamp(3.75rem, 6vw, 4.75rem)",
                  color: "#ffffff",
                  textShadow: "0 4px 20px rgba(0,0,0,0.55)",
                }}
              >
                {bmi.toFixed(1)}
              </span>
              <span
                className="text-[13px] font-medium"
                style={{ color: "rgba(255,255,255,0.72)" }}
              >
                kg/m²
              </span>
            </div>

            {/* Real BMI Spectrum Bar */}
            <div className="mb-5">
              <div className="relative h-2 w-full rounded-full overflow-hidden flex">
                <div className="h-full" style={{ width: "15.2%", background: "#38bdf8" }} />
                <div className="h-full" style={{ width: "28.3%", background: "#22c55e" }} />
                <div className="h-full" style={{ width: "21.7%", background: "#f59e0b" }} />
                <div className="h-full flex-1" style={{ background: "#ef4444" }} />
              </div>
              <div className="relative h-0">
                <div
                  className="absolute -top-3 w-3.5 h-3.5 rounded-full transition-all duration-300"
                  style={{
                    left: `${bmiPct}%`,
                    transform: "translateX(-50%)",
                    background: "#ffffff",
                    border: "2.5px solid #111111",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.45)",
                  }}
                />
              </div>
              <div
                className="flex justify-between text-[10px] mt-2 tabular-nums"
                style={{ color: "rgba(255,255,255,0.68)" }}
              >
                <span>15</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>38</span>
              </div>
            </div>

            <p
              className="text-[13px] leading-relaxed mb-7"
              style={{ color: "rgba(255,255,255,0.85)" }}
            >
              {advice}
            </p>

            {/* Clean Hairline 2-Column Targets (Zero Nested Boxes) */}
            <div
              className="grid grid-cols-2 gap-6 py-5"
              style={{
                borderTop: "1px solid rgba(255,255,255,0.18)",
                borderBottom: "1px solid rgba(255,255,255,0.18)",
              }}
            >
              <div>
                <div
                  className="text-[11px] font-semibold uppercase tracking-[0.12em] mb-1"
                  style={{ color: "rgba(255,255,255,0.72)" }}
                >
                  Daily Calories
                </div>
                <div className="flex items-baseline gap-1 tabular-nums">
                  <span
                    className="text-[30px] font-black leading-none"
                    style={{ fontFamily: "Barlow Condensed, sans-serif", color: "#ffffff" }}
                  >
                    {targetCalories.toLocaleString()}
                  </span>
                  <span className="text-[12px]" style={{ color: "rgba(255,255,255,0.7)" }}>
                    kcal
                  </span>
                </div>
              </div>

              <div className="pl-6" style={{ borderLeft: "1px solid rgba(255,255,255,0.18)" }}>
                <div
                  className="text-[11px] font-semibold uppercase tracking-[0.12em] mb-1"
                  style={{ color: "rgba(255,255,255,0.72)" }}
                >
                  Daily Protein
                </div>
                <div className="flex items-baseline gap-1 tabular-nums">
                  <span
                    className="text-[30px] font-black leading-none"
                    style={{ fontFamily: "Barlow Condensed, sans-serif", color: "#ffffff" }}
                  >
                    {proteinTarget}
                  </span>
                  <span className="text-[12px]" style={{ color: "rgba(255,255,255,0.7)" }}>
                    g
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Primary CTA + Subtle Cafe Link */}
          <div className="relative z-10 space-y-3">
            <button
              type="button"
              onClick={() => {
                if (onBookTrial) onBookTrial();
                else document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full h-12 rounded-full text-[13px] font-semibold text-white inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
              style={{ background: accent }}
            >
              <span>Book a Free Assessment</span>
              <ArrowRight size={15} />
            </button>

            <button
              type="button"
              onClick={() => navigate("/protein-hub")}
              className="w-full py-1 text-[12px] font-medium cursor-pointer bg-transparent border-0 transition-opacity hover:opacity-100 opacity-80"
              style={{ color: "#ffffff" }}
            >
              Explore shakes at AB Protein Hub →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
