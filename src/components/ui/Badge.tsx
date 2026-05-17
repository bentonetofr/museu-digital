import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "gold" | "arcane" | "crimson" | "ghost";
  size?: "sm" | "md";
  className?: string;
}

const VARIANTS: Record<string, string> = {
  default: "bg-white/5 border-white/10 text-text-secondary",
  gold: "bg-gold/10 border-gold/20 text-gold",
  arcane: "bg-arcane/10 border-arcane/20 text-arcane-light",
  crimson: "bg-crimson/10 border-crimson/20 text-red-400",
  ghost: "bg-transparent border-white/10 text-text-muted",
};

export function Badge({
  children,
  variant = "default",
  size = "sm",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-display uppercase tracking-wider",
        size === "sm" ? "px-2.5 py-0.5 text-[0.6rem]" : "px-3 py-1 text-xs",
        VARIANTS[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
