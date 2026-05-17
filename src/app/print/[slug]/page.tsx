"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Printer, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getCharacterBySlug, seedIfEmpty } from "@/lib/storage";
import { SAMPLE_CHARACTERS } from "@/data/sampleCharacters";
import { STATUS_COLORS, RARITY_COLORS, RELATION_COLORS, colorWithOpacity } from "@/lib/utils";
import type { Character } from "@/types";

export default function PrintPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [character, setCharacter] = useState<Character | null>(null);

  useEffect(() => {
    seedIfEmpty(SAMPLE_CHARACTERS);
    const char = getCharacterBySlug(slug);
    if (char) setCharacter(char);
  }, [slug]);

  if (!character) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="font-display text-xs uppercase tracking-widest text-text-muted">Carregando...</p>
      </div>
    );
  }

  const accent = character.accentColor || "#c9a96e";

  return (
    <>
      {/* Print controls — hidden on actual print */}
      <div className="no-print fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-white/[0.06] bg-bg-elevated px-6 py-3">
        <Link
          href={`/characters/${character.slug}`}
          className="flex items-center gap-2 font-display text-[0.65rem] uppercase tracking-widest text-text-muted hover:text-text-primary"
        >
          <ArrowLeft size={14} /> Voltar
        </Link>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-xl border border-gold/20 bg-gold/10 px-4 py-2 font-display text-[0.65rem] uppercase tracking-widest text-gold hover:bg-gold/20"
        >
          <Printer size={14} /> Imprimir / Salvar PDF
        </button>
      </div>

      {/* Sheet — printable area */}
      <div
        className="no-print mx-auto max-w-4xl px-6 pb-16 pt-20"
        style={{ fontFamily: "'Crimson Text', Georgia, serif" }}
      >
        <PrintSheet character={character} accent={accent} />
      </div>

      {/* This is what actually prints */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; color: black !important; }
          .print-sheet { display: block !important; padding: 20px; }
        }
      `}</style>

      <div className="print-sheet hidden">
        <PrintSheet character={character} accent={accent} />
      </div>
    </>
  );
}

function PrintSheet({ character, accent }: { character: Character; accent: string }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div
        className="rounded-2xl border p-8 text-center"
        style={{
          borderColor: colorWithOpacity(accent, 0.3),
          background: `linear-gradient(135deg, ${colorWithOpacity(accent, 0.06)}, transparent)`,
        }}
      >
        {character.imageUrl && (
          <div className="mx-auto mb-6 h-40 w-40 overflow-hidden rounded-full border-4"
            style={{ borderColor: colorWithOpacity(accent, 0.4) }}>
            <img src={character.imageUrl} alt={character.name} className="h-full w-full object-cover" />
          </div>
        )}
        <h1 className="font-display text-4xl font-bold" style={{ color: accent }}>{character.name}</h1>
        {character.title && <p className="mt-1 text-xl italic text-text-secondary">{character.title}</p>}

        <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm">
          {character.status && (
            <span className="rounded-full px-3 py-1 font-display text-xs uppercase tracking-widest"
              style={{ background: `${STATUS_COLORS[character.status]}20`, color: STATUS_COLORS[character.status], border: `1px solid ${STATUS_COLORS[character.status]}40` }}>
              {character.status}
            </span>
          )}
          {character.characterClass && <span className="text-text-secondary">{character.characterClass}</span>}
          {character.race && <span className="text-text-muted">·</span>}
          {character.race && <span className="text-text-secondary">{character.race}</span>}
          {character.age && <span className="text-text-muted">·</span>}
          {character.age && <span className="text-text-secondary">{character.age}</span>}
        </div>

        {character.tagline && (
          <blockquote className="mx-auto mt-5 max-w-xl border-l-2 pl-4 text-lg italic text-text-secondary"
            style={{ borderColor: colorWithOpacity(accent, 0.5) }}>
            &ldquo;{character.tagline}&rdquo;
          </blockquote>
        )}

        {character.universe && (
          <p className="mt-3 font-display text-[0.6rem] uppercase tracking-widest text-text-muted">{character.universe}</p>
        )}
      </div>

      {/* Summary */}
      {character.summary && (
        <SheetSection title="Resumo" accent={accent}>
          <p className="text-base text-text-secondary leading-relaxed">{character.summary}</p>
        </SheetSection>
      )}

      {/* Personality + Objective */}
      {(character.personality || character.objective) && (
        <div className="grid gap-4 sm:grid-cols-2">
          {character.personality && (
            <SheetSection title="Personalidade" accent={accent}>
              <p className="text-sm text-text-secondary leading-relaxed">{character.personality}</p>
            </SheetSection>
          )}
          {character.objective && (
            <SheetSection title="Objetivo" accent={accent}>
              <p className="text-sm text-text-secondary leading-relaxed">{character.objective}</p>
            </SheetSection>
          )}
        </div>
      )}

      {/* Powers */}
      {character.powers.length > 0 && (
        <SheetSection title="Poderes" accent={accent}>
          <div className="grid gap-2 sm:grid-cols-2">
            {character.powers.map((p) => (
              <div key={p.id} className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-3">
                <div className="flex items-center justify-between mb-1">
                  <strong className="font-display text-sm text-text-primary">{p.name}</strong>
                  {p.level && (
                    <span className="font-display text-[0.6rem] uppercase tracking-wider" style={{ color: accent }}>Nv {p.level}</span>
                  )}
                </div>
                <p className="text-sm text-text-secondary">{p.description}</p>
              </div>
            ))}
          </div>
        </SheetSection>
      )}

      {/* Inventory — key items only */}
      {character.inventory.filter((i) => i.isKeyItem).length > 0 && (
        <SheetSection title="Itens Chave" accent={accent}>
          <div className="grid gap-2 sm:grid-cols-2">
            {character.inventory.filter((i) => i.isKeyItem).map((item) => (
              <div key={item.id} className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-3">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <strong className="font-display text-sm text-text-primary">{item.name}</strong>
                  {item.rarity && (
                    <span className="rounded-full px-2 py-0.5 font-display text-[0.5rem] uppercase tracking-wider"
                      style={{ background: `${RARITY_COLORS[item.rarity]}15`, color: RARITY_COLORS[item.rarity], border: `1px solid ${RARITY_COLORS[item.rarity]}30` }}>
                      {item.rarity}
                    </span>
                  )}
                </div>
                {item.description && <p className="text-sm text-text-secondary">{item.description}</p>}
              </div>
            ))}
          </div>
        </SheetSection>
      )}

      {/* Fears + weaknesses */}
      {((character.fears && character.fears.length > 0) || (character.weaknesses && character.weaknesses.length > 0)) && (
        <div className="grid gap-4 sm:grid-cols-2">
          {character.fears && character.fears.length > 0 && (
            <SheetSection title="Medos" accent={accent}>
              <ul className="space-y-1">
                {character.fears.map((f, i) => (
                  <li key={i} className="flex gap-2 text-sm text-text-secondary">
                    <span style={{ color: accent, opacity: 0.5 }}>—</span>{f}
                  </li>
                ))}
              </ul>
            </SheetSection>
          )}
          {character.weaknesses && character.weaknesses.length > 0 && (
            <SheetSection title="Fraquezas" accent={accent}>
              <ul className="space-y-1">
                {character.weaknesses.map((w, i) => (
                  <li key={i} className="flex gap-2 text-sm text-text-secondary">
                    <span style={{ color: accent, opacity: 0.5 }}>—</span>{w}
                  </li>
                ))}
              </ul>
            </SheetSection>
          )}
        </div>
      )}

      {/* Relations summary */}
      {character.relations.length > 0 && (
        <SheetSection title="Relações Principais" accent={accent}>
          <div className="space-y-2">
            {character.relations.map((rel) => {
              const color = RELATION_COLORS[rel.type] ?? "#94a3b8";
              return (
                <div key={rel.id} className="flex items-start gap-3 rounded-lg border border-white/[0.04] p-3"
                  style={{ borderLeftWidth: 2, borderLeftColor: color }}>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <strong className="font-display text-sm text-text-primary">{rel.characterName}</strong>
                      <span className="rounded-full px-2 py-0.5 font-display text-[0.55rem] uppercase tracking-wider"
                        style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}>
                        {rel.type}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary">{rel.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </SheetSection>
      )}

      {/* Timeline summary */}
      {character.timeline.length > 0 && (
        <SheetSection title="Linha do Tempo" accent={accent}>
          <div className="space-y-3">
            {[...character.timeline].sort((a, b) => a.order - b.order).map((ev) => (
              <div key={ev.id} className="flex gap-4 items-start">
                <div className="w-32 flex-shrink-0 font-display text-[0.6rem] uppercase tracking-wider text-text-muted leading-tight">{ev.era}</div>
                <div className="flex-1">
                  <strong className="font-display text-sm text-text-primary">{ev.title}</strong>
                  <p className="text-sm text-text-secondary">{ev.description}</p>
                </div>
              </div>
            ))}
          </div>
        </SheetSection>
      )}

      {/* Quotes */}
      {character.quotes.length > 0 && (
        <SheetSection title="Falas Marcantes" accent={accent}>
          <div className="space-y-3">
            {character.quotes.map((q) => (
              <blockquote key={q.id} className="border-l-2 pl-4"
                style={{ borderColor: colorWithOpacity(accent, 0.4) }}>
                <p className="font-body text-base italic text-text-primary">&ldquo;{q.text}&rdquo;</p>
                {q.context && <p className="mt-1 font-display text-[0.6rem] uppercase tracking-widest text-text-muted">— {q.context}</p>}
              </blockquote>
            ))}
          </div>
        </SheetSection>
      )}

      {/* Author notes */}
      {character.authorNotes && (
        <SheetSection title="Notas do Autor" accent={accent}>
          <p className="text-sm italic text-text-secondary">{character.authorNotes}</p>
        </SheetSection>
      )}

      {/* Footer */}
      <div className="text-center py-4">
        <p className="font-display text-[0.6rem] uppercase tracking-[0.3em] text-text-muted">
          Museu Digital de Personagens — {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}

function SheetSection({
  title,
  accent,
  children,
}: {
  title: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/[0.05] bg-white/[0.015] p-5">
      <h3
        className="mb-4 font-display text-[0.65rem] uppercase tracking-widest pb-3 border-b border-white/[0.05]"
        style={{ color: accent, opacity: 0.8 }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}
