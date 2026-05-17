"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Edit2, Trash2, ExternalLink, Star, Sword } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Badge } from "@/components/ui/Badge";
import { colorWithOpacity } from "@/lib/utils";
import type { Character } from "@/types";

interface CharacterCardProps {
  character: Character;
  onEdit?: (character: Character) => void;
  onDelete?: (character: Character) => void;
  index?: number;
}

export function CharacterCard({
  character,
  onEdit,
  onDelete,
  index = 0,
}: CharacterCardProps) {
  const [hovered, setHovered] = useState(false);
  const accent = character.accentColor || "#c9a96e";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative rounded-2xl border border-white/[0.06] bg-bg-card overflow-hidden"
      style={{
        boxShadow: hovered
          ? `0 8px 40px rgba(0,0,0,0.5), 0 0 20px ${colorWithOpacity(accent, 0.12)}`
          : "0 4px 20px rgba(0,0,0,0.4)",
        transition: "box-shadow 0.3s ease",
      }}
    >
      {/* Accent top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          opacity: hovered ? 0.7 : 0.3,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Background image */}
      <div className="relative h-48 overflow-hidden">
        {character.imageUrl ? (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
              style={{
                backgroundImage: `url(${character.imageUrl})`,
                transform: hovered ? "scale(1.06)" : "scale(1)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-bg-card/60 to-transparent" />
          </>
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${colorWithOpacity(accent, 0.08)}, transparent)` }}
          >
            <Sword size={40} style={{ color: accent, opacity: 0.3 }} />
          </div>
        )}

        {/* Status badge */}
        <div className="absolute top-3 left-3">
          <StatusBadge status={character.status} />
        </div>

        {/* Importance */}
        <div className="absolute top-3 right-3 flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={10}
              fill={i < character.importanceLevel ? accent : "transparent"}
              style={{ color: accent, opacity: i < character.importanceLevel ? 1 : 0.25 }}
            />
          ))}
        </div>

        {/* Action buttons */}
        <motion.div
          className="absolute bottom-3 right-3 flex gap-1.5"
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 4 }}
          transition={{ duration: 0.2 }}
        >
          {onEdit && (
            <button
              onClick={(e) => { e.preventDefault(); onEdit(character); }}
              className="rounded-lg bg-white/10 p-1.5 text-text-secondary backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-text-primary"
            >
              <Edit2 size={14} />
            </button>
          )}
          {onDelete && (
            <button
              onClick={(e) => { e.preventDefault(); onDelete(character); }}
              className="rounded-lg bg-red-500/10 p-1.5 text-red-400 backdrop-blur-sm transition-colors hover:bg-red-500/20"
            >
              <Trash2 size={14} />
            </button>
          )}
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Universe */}
        {character.universe && (
          <p className="mb-1 font-display text-[0.6rem] uppercase tracking-widest text-text-muted">
            {character.universe}
          </p>
        )}

        {/* Name */}
        <h3 className="font-display text-lg font-semibold text-text-primary leading-tight">
          {character.name}
        </h3>

        {/* Title */}
        {character.title && (
          <p className="mt-0.5 text-sm italic" style={{ color: accent, opacity: 0.85 }}>
            {character.title}
          </p>
        )}

        {/* Class / race */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {character.characterClass && (
            <Badge variant="ghost" size="sm">{character.characterClass}</Badge>
          )}
          {character.race && (
            <Badge variant="ghost" size="sm">{character.race}</Badge>
          )}
        </div>

        {/* Tagline */}
        {character.tagline && (
          <p className="mt-3 text-sm italic text-text-secondary line-clamp-2">
            &ldquo;{character.tagline}&rdquo;
          </p>
        )}

        {/* Tags */}
        {character.tags && character.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {character.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/[0.04] px-2 py-0.5 font-display text-[0.55rem] uppercase tracking-wider text-text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-4">
          <Link
            href={`/characters/${character.slug}`}
            className="flex items-center justify-center gap-2 rounded-xl border py-2 text-sm font-display uppercase tracking-wider transition-all duration-200"
            style={{
              borderColor: colorWithOpacity(accent, hovered ? 0.4 : 0.15),
              color: hovered ? accent : "#a89880",
              background: hovered ? colorWithOpacity(accent, 0.06) : "transparent",
            }}
          >
            <ExternalLink size={14} />
            Ver Personagem
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
