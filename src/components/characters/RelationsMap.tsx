"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { RELATION_COLORS } from "@/lib/utils";
import type { Relation } from "@/types";

const TYPE_LABELS: Record<string, string> = {
  aliado: "Aliado",
  inimigo: "Inimigo",
  família: "Família",
  mentor: "Mentor",
  rival: "Rival",
  amor: "Amor",
  dívida: "Dívida",
  desconhecido: "Desconhecido",
};

interface RelationsMapProps {
  relations: Relation[];
  characterName: string;
  accentColor?: string;
}

export function RelationsMap({
  relations,
  characterName,
  accentColor = "#c9a96e",
}: RelationsMapProps) {
  if (relations.length === 0) {
    return (
      <p className="py-8 text-center text-text-muted italic">
        Nenhuma relação registrada.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {/* Central node + connections */}
      <div className="relative hidden lg:flex items-center justify-center py-8">
        {/* Central character */}
        <div
          className="relative z-10 flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full border-2 text-center"
          style={{
            background: `${accentColor}15`,
            borderColor: `${accentColor}50`,
            boxShadow: `0 0 30px ${accentColor}20`,
          }}
        >
          <span
            className="font-display text-[0.55rem] uppercase tracking-wide leading-tight px-1 text-center"
            style={{ color: accentColor }}
          >
            {characterName.split(" ")[0]}
          </span>
        </div>

        {/* Relation spokes */}
        <div className="absolute inset-0 flex items-center justify-center">
          {relations.slice(0, 8).map((rel, i) => {
            const total = Math.min(relations.length, 8);
            const angle = (i / total) * 360 - 90;
            const radius = 160;
            const rad = (angle * Math.PI) / 180;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;
            const color = RELATION_COLORS[rel.type] ?? "#94a3b8";

            return (
              <motion.div
                key={rel.id}
                className="absolute"
                style={{ transform: `translate(${x}px, ${y}px)` }}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                {/* Line from center */}
                <svg
                  className="pointer-events-none absolute"
                  style={{
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
                    width: 2,
                    height: radius,
                    transformOrigin: "top center",
                  }}
                  viewBox={`0 0 2 ${radius}`}
                >
                  <line
                    x1="1"
                    y1="0"
                    x2="1"
                    y2={radius}
                    stroke={color}
                    strokeOpacity={0.2}
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                </svg>

                {/* Node */}
                <div
                  className="relative flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full border text-center transition-all hover:scale-110"
                  style={{
                    background: `${color}10`,
                    borderColor: `${color}30`,
                  }}
                >
                  <span
                    className="font-display text-[0.5rem] uppercase tracking-wide leading-tight px-1 text-center"
                    style={{ color }}
                  >
                    {rel.characterName.split(" ")[0]}
                  </span>
                  {/* Intensity dots */}
                  <div className="flex gap-0.5 mt-0.5">
                    {Array.from({ length: rel.intensity }).map((_, j) => (
                      <div
                        key={j}
                        className="h-1 w-1 rounded-full"
                        style={{ background: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Type label */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-1.5 py-0.5 font-display text-[0.5rem] uppercase tracking-wider"
                  style={{
                    top: "calc(100% - 4px)",
                    background: `${color}15`,
                    color,
                    border: `1px solid ${color}25`,
                  }}
                >
                  {TYPE_LABELS[rel.type]}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Card list (always visible, fallback for mobile) */}
      <div className="grid gap-3 sm:grid-cols-2">
        {relations.map((rel, i) => {
          const color = RELATION_COLORS[rel.type] ?? "#94a3b8";

          return (
            <motion.div
              key={rel.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-4"
              style={{
                borderLeftWidth: 3,
                borderLeftColor: color,
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  {rel.characterSlug ? (
                    <Link
                      href={`/characters/${rel.characterSlug}`}
                      className="font-display text-sm font-semibold text-text-primary transition-colors hover:text-gold"
                    >
                      {rel.characterName}
                    </Link>
                  ) : (
                    <p className="font-display text-sm font-semibold text-text-primary">
                      {rel.characterName}
                    </p>
                  )}
                  <p className="mt-1 text-sm text-text-secondary leading-relaxed">
                    {rel.description}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <span
                    className="rounded-full px-2 py-0.5 font-display text-[0.55rem] uppercase tracking-widest"
                    style={{
                      background: `${color}15`,
                      color,
                      border: `1px solid ${color}30`,
                    }}
                  >
                    {TYPE_LABELS[rel.type]}
                  </span>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <div
                        key={j}
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          background: j < rel.intensity ? color : "rgba(255,255,255,0.1)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
