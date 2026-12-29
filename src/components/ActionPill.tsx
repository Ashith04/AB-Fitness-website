import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react";

export type ActionPillProps = {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: "light" | "dark" | "brand" | "outline-dark" | "outline-light";
  direction?: "up-right" | "right" | "left";
  size?: "sm" | "md" | "lg";
  className?: string;
  fullWidth?: boolean;
};

export default function ActionPill({
  label,
  onClick,
  href,
  target,
  rel,
  variant = "light",
  direction = "up-right",
  size = "md",
  className = "",
  fullWidth = false,
}: ActionPillProps) {
  const styles = {
    light: {
      bg: "#ffffff",
      color: "#111111",
      border: "1px solid rgba(0,0,0,0.08)",
      circleBg: "#111111",
      circleColor: "#ffffff",
    },
    dark: {
      bg: "#111111",
      color: "#ffffff",
      border: "1px solid rgba(255,255,255,0.12)",
      circleBg: "#ffffff",
      circleColor: "#111111",
    },
    brand: {
      bg: "#ff4800",
      color: "#ffffff",
      border: "1px solid rgba(255,72,0,0.2)",
      circleBg: "#111111",
      circleColor: "#ffffff",
    },
    "outline-dark": {
      bg: "rgba(255,255,255,0.06)",
      color: "#f5f5f5",
      border: "1px solid rgba(255,255,255,0.18)",
      circleBg: "#ffffff",
      circleColor: "#111111",
    },
    "outline-light": {
      bg: "rgba(0,0,0,0.04)",
      color: "#111111",
      border: "1px solid rgba(0,0,0,0.14)",
      circleBg: "#111111",
      circleColor: "#ffffff",
    },
  }[variant];

  const sizing = {
    sm: {
      pill: "h-9 text-[12px] gap-2",
      padLeft: direction === "left" ? "pl-1 pr-3.5" : "pl-3.5 pr-1",
      circle: "w-7 h-7",
      icon: 14,
    },
    md: {
      pill: "h-10 text-[13px] gap-2.5",
      padLeft: direction === "left" ? "pl-1.5 pr-4" : "pl-4 pr-1.5",
      circle: "w-7 h-7",
      icon: 15,
    },
    lg: {
      pill: "h-12 text-[13px] gap-3",
      padLeft: direction === "left" ? "pl-1.5 pr-5" : "pl-5 pr-1.5",
      circle: "w-9 h-9",
      icon: 16,
    },
  }[size];

  const IconEl =
    direction === "left" ? (
      <ArrowLeft size={sizing.icon} strokeWidth={2.2} />
    ) : direction === "right" ? (
      <ArrowRight size={sizing.icon} strokeWidth={2.2} />
    ) : (
      <ArrowUpRight size={sizing.icon} strokeWidth={2.2} />
    );

  const badge = (
    <span
      className={`${sizing.circle} rounded-full inline-flex items-center justify-center shrink-0 transition-transform duration-200 ${
        direction === "left"
          ? "group-hover:-translate-x-0.5"
          : direction === "right"
            ? "group-hover:translate-x-0.5"
            : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      }`}
      style={{
        background: styles.circleBg,
        color: styles.circleColor,
      }}
    >
      {IconEl}
    </span>
  );

  const sharedClass = `group inline-flex items-center ${fullWidth ? "w-full justify-between" : "justify-center"} rounded-full font-semibold whitespace-nowrap cursor-pointer transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] ${sizing.pill} ${sizing.padLeft} ${className}`;
  const sharedStyle = {
    background: styles.bg,
    color: styles.color,
    border: styles.border,
    textDecoration: "none",
  };

  const inner =
    direction === "left" ? (
      <>
        {badge}
        <span>{label}</span>
      </>
    ) : (
      <>
        <span>{label}</span>
        {badge}
      </>
    );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={sharedClass} style={sharedStyle}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClass} style={sharedStyle}>
      {inner}
    </button>
  );
}
