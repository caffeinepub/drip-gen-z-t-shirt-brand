interface SectionHeaderProps {
  number: string;
  title: string;
  emoji?: string;
  subtitle?: string;
  align?: "left" | "center";
  accentColor?: "green" | "pink" | "cyan";
}

const accentStyles = {
  green: {
    number: "text-neon-green",
    underline: "oklch(0.82 0.22 152)",
    glow: "oklch(0.82 0.22 152 / 0.35)",
  },
  pink: {
    number: "text-neon-pink",
    underline: "oklch(0.65 0.28 320)",
    glow: "oklch(0.65 0.28 320 / 0.35)",
  },
  cyan: {
    number: "text-neon-cyan",
    underline: "oklch(0.82 0.16 205)",
    glow: "oklch(0.82 0.16 205 / 0.35)",
  },
};

export function SectionHeader({
  number,
  title,
  emoji,
  subtitle,
  align = "left",
  accentColor = "green",
}: SectionHeaderProps) {
  const accent = accentStyles[accentColor];
  const isCenter = align === "center";

  return (
    <div className={isCenter ? "text-center" : ""}>
      {/* Section number marker */}
      <div
        className={`flex items-center gap-3 mb-3 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span
          className={`font-display font-extrabold text-xs tracking-[0.25em] uppercase ${
            accent.number
          } opacity-70`}
        >
          {number}
        </span>
        <span
          className="flex-1 h-px opacity-20"
          style={{
            maxWidth: isCenter ? "48px" : "64px",
            background: accent.underline,
          }}
        />
      </div>

      {/* Main heading with neon glow on key word */}
      <h2
        className="font-display font-extrabold text-white uppercase text-3xl md:text-4xl tracking-tight"
        style={{
          textShadow: `0 0 40px ${accent.glow}`,
        }}
      >
        {title}
        {emoji && (
          <span className="ml-2" style={{ textShadow: "none" }}>
            {emoji}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-1.5 text-sm md:text-base text-muted-foreground ${
            isCenter ? "mx-auto max-w-sm" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
