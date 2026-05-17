import { cn } from "@/lib/utils";
import type { CharacterStatus } from "@/types";

const STATUS_CONFIG: Record<
  CharacterStatus,
  { color: string; bg: string; dot: string; label: string }
> = {
  Vivo: {
    color: "text-emerald-400",
    bg: "bg-emerald-400/10 border-emerald-400/20",
    dot: "bg-emerald-400",
    label: "Vivo",
  },
  Morto: {
    color: "text-red-400",
    bg: "bg-red-400/10 border-red-400/20",
    dot: "bg-red-400",
    label: "Morto",
  },
  Desaparecido: {
    color: "text-yellow-400",
    bg: "bg-yellow-400/10 border-yellow-400/20",
    dot: "bg-yellow-400",
    label: "Desaparecido",
  },
  Lendário: {
    color: "text-gold",
    bg: "bg-gold/10 border-gold/20",
    dot: "bg-gold",
    label: "Lendário",
  },
  Desconhecido: {
    color: "text-slate-400",
    bg: "bg-slate-400/10 border-slate-400/20",
    dot: "bg-slate-400",
    label: "Desconhecido",
  },
};

interface StatusBadgeProps {
  status: CharacterStatus;
  className?: string;
  showDot?: boolean;
  size?: "sm" | "md";
}

export function StatusBadge({
  status,
  className,
  showDot = true,
  size = "sm",
}: StatusBadgeProps) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG["Desconhecido"];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-display uppercase tracking-widest",
        size === "sm" ? "text-[0.6rem]" : "text-xs",
        config.bg,
        config.color,
        className
      )}
    >
      {showDot && (
        <span
          className={cn(
            "rounded-full",
            size === "sm" ? "h-1.5 w-1.5" : "h-2 w-2",
            config.dot,
            status === "Vivo" && "animate-pulse"
          )}
        />
      )}
      {config.label}
    </span>
  );
}
