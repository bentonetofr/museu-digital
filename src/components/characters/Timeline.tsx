"use client";
import { motion } from "framer-motion";
import {
  Baby, Zap, Trophy, Heart, Sparkles, Swords, Skull, Star
} from "lucide-react";
import { TIMELINE_COLORS } from "@/lib/utils";
import type { TimelineEvent, TimelineEventType } from "@/types";

const TYPE_ICONS: Record<TimelineEventType, React.ComponentType<{ size?: number; className?: string }>> = {
  nascimento: Baby,
  trauma: Zap,
  conquista: Trophy,
  perda: Heart,
  transformação: Sparkles,
  batalha: Swords,
  morte: Skull,
  outro: Star,
};

const TYPE_LABELS: Record<TimelineEventType, string> = {
  nascimento: "Nascimento",
  trauma: "Trauma",
  conquista: "Conquista",
  perda: "Perda",
  transformação: "Transformação",
  batalha: "Batalha",
  morte: "Morte",
  outro: "Evento",
};

interface TimelineProps {
  events: TimelineEvent[];
  accentColor?: string;
}

export function Timeline({ events, accentColor = "#c9a96e" }: TimelineProps) {
  const sorted = [...events].sort((a, b) => a.order - b.order);

  if (sorted.length === 0) {
    return (
      <p className="py-8 text-center text-text-muted italic">
        Nenhum evento registrado na linha do tempo.
      </p>
    );
  }

  return (
    <div className="relative">
      {/* Vertical line */}
      <div
        className="absolute left-5 top-0 bottom-0 w-px"
        style={{
          background: `linear-gradient(to bottom, transparent, ${accentColor}40, ${accentColor}20, transparent)`,
        }}
      />

      <div className="space-y-6 pl-14">
        {sorted.map((event, idx) => {
          const Icon = TYPE_ICONS[event.type] ?? Star;
          const color = TIMELINE_COLORS[event.type] ?? accentColor;

          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="relative"
            >
              {/* Icon node */}
              <div
                className="absolute -left-9 flex h-8 w-8 items-center justify-center rounded-full border"
                style={{
                  background: `${color}15`,
                  borderColor: `${color}35`,
                  boxShadow: `0 0 10px ${color}20`,
                }}
              >
                <Icon size={14} style={{ color }} />
              </div>

              {/* Content card */}
              <div className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-4">
                {/* Type + era */}
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-2 py-0.5 font-display text-[0.6rem] uppercase tracking-widest"
                    style={{
                      background: `${color}15`,
                      color,
                      border: `1px solid ${color}30`,
                    }}
                  >
                    {TYPE_LABELS[event.type]}
                  </span>
                  <span className="font-display text-[0.6rem] uppercase tracking-widest text-text-muted">
                    {event.era}
                  </span>
                </div>

                <h4 className="font-display text-sm font-semibold text-text-primary">
                  {event.title}
                </h4>
                <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                  {event.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
