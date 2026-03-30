interface BadgePillProps {
  badge: string;
}

export function BadgePill({ badge }: BadgePillProps) {
  if (!badge) return null;

  const styles: Record<string, string> = {
    trending: "bg-neon-green text-drip-bg",
    bestseller: "text-neon-cyan border border-neon-cyan",
    limited: "bg-neon-pink text-white",
    new: "bg-yellow-400 text-drip-bg",
  };

  const labels: Record<string, string> = {
    trending: "🔥 TRENDING",
    bestseller: "🏆 BESTSELLER",
    limited: "⚡ LIMITED",
    new: "✨ NEW",
  };

  const style = styles[badge] ?? "bg-muted text-foreground";
  const label = labels[badge] ?? badge.toUpperCase();

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wider ${style}`}
    >
      {label}
    </span>
  );
}
