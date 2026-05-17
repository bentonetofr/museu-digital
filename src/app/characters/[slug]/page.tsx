"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Edit2, Printer, Music, Star, Sword, Shield,
  Package, Quote, Users, ScrollText, Image as ImageIcon, FileText, Trash2,
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Badge } from "@/components/ui/Badge";
import { Timeline } from "@/components/characters/Timeline";
import { RelationsMap } from "@/components/characters/RelationsMap";
import { Gallery } from "@/components/characters/Gallery";
import { CharacterForm } from "@/components/characters/CharacterForm";
import { Modal } from "@/components/ui/Modal";
import {
  getCharacterBySlug,
  updateCharacter,
  deleteCharacter,
  seedIfEmpty,
} from "@/lib/storage";
import { SAMPLE_CHARACTERS } from "@/data/sampleCharacters";
import { colorWithOpacity, RARITY_COLORS } from "@/lib/utils";
import type { Character } from "@/types";

// ── Section wrapper ─────────────────────────────────────────────────────
function Section({
  id,
  icon: Icon,
  title,
  children,
  accent = "#c9a96e",
}: {
  id?: string;
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  title: string;
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-white/[0.05] bg-white/[0.015] p-6"
    >
      <div className="mb-5 flex items-center gap-3">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-lg"
          style={{ background: `${accent}12`, border: `1px solid ${accent}25` }}
        >
          <Icon size={16} style={{ color: accent }} />
        </div>
        <h2 className="font-display text-xs uppercase tracking-widest" style={{ color: accent, opacity: 0.8 }}>
          {title}
        </h2>
      </div>
      {children}
    </motion.section>
  );
}

// ── Main page ────────────────────────────────────────────────────────────
export default function CharacterPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [character, setCharacter] = useState<Character | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [activeTab, setActiveTab] = useState("historia");

  useEffect(() => {
    seedIfEmpty(SAMPLE_CHARACTERS);
    const char = getCharacterBySlug(slug);
    if (char) setCharacter(char);
    else setNotFound(true);
  }, [slug]);

  const refresh = () => {
    const char = getCharacterBySlug(slug);
    if (char) setCharacter(char);
  };

  if (notFound) {
    return (
      <>
        <Header />
        <main className="flex min-h-screen items-center justify-center pt-20">
          <div className="text-center">
            <p className="font-display text-6xl text-gold/20">404</p>
            <h1 className="mt-4 font-display text-2xl text-text-primary">Personagem não encontrado</h1>
            <p className="mt-2 text-text-secondary">Este registro não existe no arquivo.</p>
            <Link href="/gallery" className="mt-6 inline-flex items-center gap-2 font-display text-xs uppercase tracking-widest text-gold hover:underline">
              <ArrowLeft size={14} /> Voltar à Galeria
            </Link>
          </div>
        </main>
      </>
    );
  }

  if (!character) {
    return (
      <>
        <Header />
        <main className="flex min-h-screen items-center justify-center pt-20">
          <div className="text-center text-text-muted">
            <div className="shimmer mx-auto h-6 w-32 rounded-lg" />
            <p className="mt-4 font-display text-xs uppercase tracking-widest">Carregando...</p>
          </div>
        </main>
      </>
    );
  }

  const accent = character.accentColor || "#c9a96e";

  const TABS = [
    { id: "historia", label: "História", icon: ScrollText },
    { id: "habilidades", label: "Habilidades", icon: Sword },
    { id: "inventario", label: "Inventário", icon: Package },
    { id: "relacoes", label: "Relações", icon: Users },
    { id: "timeline", label: "Linha do Tempo", icon: ScrollText },
    { id: "galeria", label: "Galeria", icon: ImageIcon },
    { id: "falas", label: "Falas", icon: Quote },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-16">

        {/* ── HERO ────────────────────────────────────────── */}
        <div className="relative min-h-[75vh] overflow-hidden">
          {/* Background image */}
          {character.imageUrl && (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${character.imageUrl})` }}
            />
          )}

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/75 to-bg-base/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-base/80 via-transparent to-transparent" />

          {/* Accent glow from below */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-2/3"
            style={{ background: `radial-gradient(ellipse, ${colorWithOpacity(accent, 0.12)} 0%, transparent 70%)` }}
          />

          {/* Accent top stripe */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)`, opacity: 0.4 }}
          />

          {/* Content */}
          <div className="relative z-10 flex min-h-[75vh] flex-col justify-end px-6 pb-10 pt-28">
            <div className="mx-auto w-full max-w-5xl">
              {/* Back + actions */}
              <div className="mb-8 flex items-center justify-between">
                <Link
                  href="/gallery"
                  className="flex items-center gap-2 font-display text-[0.65rem] uppercase tracking-widest text-text-muted transition-colors hover:text-text-primary"
                >
                  <ArrowLeft size={14} /> Galeria
                </Link>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/print/${character.slug}`}
                    className="flex items-center gap-1.5 rounded-xl border border-white/[0.07] px-3 py-2 font-display text-[0.6rem] uppercase tracking-widest text-text-muted transition-colors hover:border-white/15 hover:text-text-primary"
                  >
                    <Printer size={13} /> Exportar
                  </Link>
                  <button
                    onClick={() => setShowEdit(true)}
                    className="flex items-center gap-1.5 rounded-xl border border-white/[0.07] px-3 py-2 font-display text-[0.6rem] uppercase tracking-widest text-text-muted transition-colors hover:border-white/15 hover:text-text-primary"
                  >
                    <Edit2 size={13} /> Editar
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="flex items-center gap-1.5 rounded-xl border border-red-500/15 px-3 py-2 font-display text-[0.6rem] uppercase tracking-widest text-red-400/60 transition-colors hover:border-red-500/30 hover:text-red-400"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              {/* Universe */}
              {character.universe && (
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="mb-3 font-display text-[0.6rem] uppercase tracking-[0.35em] text-text-muted"
                >
                  {character.universe}
                </motion.p>
              )}

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="font-display text-5xl font-bold leading-none sm:text-7xl"
                style={{
                  background: `linear-gradient(135deg, #ede6da 0%, ${accent} 60%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {character.name}
              </motion.h1>

              {/* Title */}
              {character.title && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-2 font-body text-xl italic"
                  style={{ color: accent, opacity: 0.75 }}
                >
                  {character.title}
                </motion.p>
              )}

              {/* Status + badges */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-4 flex flex-wrap items-center gap-2"
              >
                <StatusBadge status={character.status} size="md" />
                {character.characterClass && <Badge variant="ghost">{character.characterClass}</Badge>}
                {character.race && <Badge variant="ghost">{character.race}</Badge>}
                {character.age && <Badge variant="ghost">{character.age}</Badge>}
                {/* Importance stars */}
                <div className="flex items-center gap-0.5 ml-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      fill={i < character.importanceLevel ? accent : "transparent"}
                      style={{ color: accent, opacity: i < character.importanceLevel ? 1 : 0.2 }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Tagline */}
              {character.tagline && (
                <motion.blockquote
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="mt-5 max-w-2xl border-l-2 pl-4 font-body text-lg italic text-text-secondary"
                  style={{ borderColor: colorWithOpacity(accent, 0.4) }}
                >
                  &ldquo;{character.tagline}&rdquo;
                </motion.blockquote>
              )}

              {/* Summary */}
              {character.summary && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="mt-4 max-w-2xl text-base text-text-secondary leading-relaxed"
                >
                  {character.summary}
                </motion.p>
              )}
            </div>
          </div>
        </div>

        {/* ── TABS ─────────────────────────────────────────── */}
        <div className="sticky top-16 z-30 border-b border-white/[0.04] bg-bg-base/90 backdrop-blur-md">
          <div className="mx-auto max-w-5xl overflow-x-auto">
            <div className="flex gap-0 px-6 min-w-max">
              {TABS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => {
                    setActiveTab(id);
                    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`relative px-4 py-4 font-display text-[0.65rem] uppercase tracking-widest transition-colors ${
                    activeTab === id ? "text-gold" : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  {label}
                  {activeTab === id && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-px"
                      style={{ background: accent }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── CONTENT SECTIONS ─────────────────────────────── */}
        <div className="mx-auto max-w-5xl space-y-6 px-6 py-10">

          {/* Personality + Objective quick-facts */}
          {(character.personality || character.objective || character.fears?.length || character.weaknesses?.length) && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {character.personality && (
                <div className="glass rounded-xl p-4" style={{ borderColor: colorWithOpacity(accent, 0.12) }}>
                  <p className="mb-2 font-display text-[0.6rem] uppercase tracking-widest" style={{ color: accent, opacity: 0.7 }}>Personalidade</p>
                  <p className="text-sm text-text-secondary leading-relaxed line-clamp-4">{character.personality}</p>
                </div>
              )}
              {character.objective && (
                <div className="glass rounded-xl p-4" style={{ borderColor: colorWithOpacity(accent, 0.12) }}>
                  <p className="mb-2 font-display text-[0.6rem] uppercase tracking-widest" style={{ color: accent, opacity: 0.7 }}>Objetivo</p>
                  <p className="text-sm text-text-secondary leading-relaxed line-clamp-4">{character.objective}</p>
                </div>
              )}
              {character.fears && character.fears.length > 0 && (
                <div className="glass rounded-xl p-4" style={{ borderColor: colorWithOpacity(accent, 0.12) }}>
                  <p className="mb-2 font-display text-[0.6rem] uppercase tracking-widest" style={{ color: accent, opacity: 0.7 }}>Medos</p>
                  <ul className="space-y-1">
                    {character.fears.map((f, i) => (
                      <li key={i} className="text-sm text-text-secondary flex gap-2"><span style={{ color: accent, opacity: 0.5 }}>—</span>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
              {character.weaknesses && character.weaknesses.length > 0 && (
                <div className="glass rounded-xl p-4" style={{ borderColor: colorWithOpacity(accent, 0.12) }}>
                  <p className="mb-2 font-display text-[0.6rem] uppercase tracking-widest" style={{ color: accent, opacity: 0.7 }}>Fraquezas</p>
                  <ul className="space-y-1">
                    {character.weaknesses.map((w, i) => (
                      <li key={i} className="text-sm text-text-secondary flex gap-2"><span style={{ color: accent, opacity: 0.5 }}>—</span>{w}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* História */}
          <Section id="historia" icon={ScrollText} title="História" accent={accent}>
            {character.history ? (
              <div className="prose-dark whitespace-pre-line text-base text-text-secondary leading-relaxed">
                {character.history}
              </div>
            ) : (
              <p className="italic text-text-muted">Nenhuma história registrada.</p>
            )}
          </Section>

          {/* Habilidades */}
          <Section id="habilidades" icon={Sword} title="Poderes & Habilidades" accent={accent}>
            {character.powers.length === 0 ? (
              <p className="italic text-text-muted">Nenhum poder registrado.</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {character.powers.map((power) => (
                  <div
                    key={power.id}
                    className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-4"
                    style={{ borderLeftWidth: 2, borderLeftColor: colorWithOpacity(accent, 0.4) }}
                  >
                    <div className="mb-1 flex items-center justify-between">
                      <h4 className="font-display text-sm font-semibold text-text-primary">{power.name}</h4>
                      {power.level && (
                        <div className="flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <div
                              key={i}
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ background: i < (power.level ?? 0) ? accent : "rgba(255,255,255,0.1)" }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{power.description}</p>
                  </div>
                ))}
              </div>
            )}
          </Section>

          {/* Inventário */}
          <Section id="inventario" icon={Package} title="Inventário" accent={accent}>
            {character.inventory.length === 0 ? (
              <p className="italic text-text-muted">Inventário vazio.</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {character.inventory.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-xl border border-white/[0.05] bg-white/[0.02] p-4 ${item.isKeyItem ? "ring-1" : ""}`}
                    style={item.isKeyItem ? { ringColor: colorWithOpacity(accent, 0.2) } : {}}
                  >
                    <div className="mb-1.5 flex items-start justify-between gap-2">
                      <h4 className="font-display text-sm font-semibold text-text-primary">{item.name}</h4>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        {item.isKeyItem && (
                          <span className="font-display text-[0.5rem] uppercase tracking-widest" style={{ color: accent }}>Chave</span>
                        )}
                        {item.rarity && (
                          <span
                            className="rounded-full px-2 py-0.5 font-display text-[0.55rem] uppercase tracking-widest"
                            style={{
                              background: `${RARITY_COLORS[item.rarity]}15`,
                              color: RARITY_COLORS[item.rarity],
                              border: `1px solid ${RARITY_COLORS[item.rarity]}30`,
                            }}
                          >
                            {item.rarity}
                          </span>
                        )}
                      </div>
                    </div>
                    {item.description && (
                      <p className="text-sm text-text-secondary">{item.description}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Section>

          {/* Relações */}
          <Section id="relacoes" icon={Users} title="Relações" accent={accent}>
            <RelationsMap
              relations={character.relations}
              characterName={character.name}
              accentColor={accent}
            />
          </Section>

          {/* Linha do Tempo */}
          <Section id="timeline" icon={ScrollText} title="Linha do Tempo" accent={accent}>
            <Timeline events={character.timeline} accentColor={accent} />
          </Section>

          {/* Galeria */}
          <Section id="galeria" icon={ImageIcon} title="Galeria de Artes" accent={accent}>
            <Gallery images={character.gallery} />
          </Section>

          {/* Falas */}
          <Section id="falas" icon={Quote} title="Falas Marcantes" accent={accent}>
            {character.quotes.length === 0 ? (
              <p className="italic text-text-muted">Nenhuma fala registrada.</p>
            ) : (
              <div className="space-y-4">
                {character.quotes.map((q, i) => (
                  <motion.blockquote
                    key={q.id}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="rounded-xl border-l-2 bg-white/[0.02] p-5"
                    style={{ borderColor: colorWithOpacity(accent, 0.5) }}
                  >
                    <p className="font-body text-lg italic text-text-primary">
                      &ldquo;{q.text}&rdquo;
                    </p>
                    {q.context && (
                      <p className="mt-2 font-display text-[0.6rem] uppercase tracking-widest text-text-muted">
                        — {q.context}
                      </p>
                    )}
                  </motion.blockquote>
                ))}
              </div>
            )}
          </Section>

          {/* Trilha + Notas do Autor */}
          {(character.soundtrackUrl || character.authorNotes) && (
            <div className="grid gap-4 sm:grid-cols-2">
              {character.soundtrackUrl && (
                <Section icon={Music} title="Trilha Sonora" accent={accent}>
                  <a
                    href={character.soundtrackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-white/10"
                  >
                    <Music size={20} style={{ color: accent }} />
                    <span className="text-sm text-text-secondary">Abrir trilha sonora</span>
                  </a>
                </Section>
              )}
              {character.authorNotes && (
                <Section icon={FileText} title="Notas do Autor" accent={accent}>
                  <p className="text-sm italic text-text-secondary leading-relaxed">
                    {character.authorNotes}
                  </p>
                </Section>
              )}
            </div>
          )}

          {/* Tags */}
          {character.tags && character.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {character.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border px-3 py-1 font-display text-[0.6rem] uppercase tracking-widest text-text-muted"
                  style={{ borderColor: colorWithOpacity(accent, 0.15), background: colorWithOpacity(accent, 0.04) }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* ── Edit Modal ─────────────────────────────────────── */}
      <Modal open={showEdit} onClose={() => setShowEdit(false)} title="Editar Personagem" size="xl">
        <CharacterForm
          character={character}
          onSave={(data) => {
            updateCharacter(character.id, data);
            refresh();
            setShowEdit(false);
          }}
          onCancel={() => setShowEdit(false)}
        />
      </Modal>

      {/* ── Delete Confirm ─────────────────────────────────── */}
      <Modal open={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} size="sm">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 border border-red-500/20">
            <Trash2 size={22} className="text-red-400" />
          </div>
          <h3 className="font-display text-lg text-text-primary">Remover Personagem</h3>
          <p className="mt-2 text-sm text-text-secondary">
            Remover <strong className="text-text-primary">{character.name}</strong> permanentemente?
          </p>
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => {
                deleteCharacter(character.id);
                router.push("/gallery");
              }}
              className="flex-1 rounded-xl bg-red-500/15 py-3 font-display text-xs uppercase tracking-widest text-red-400 transition-colors hover:bg-red-500/25 border border-red-500/20"
            >
              Remover
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="flex-1 rounded-xl border border-white/[0.07] py-3 font-display text-xs uppercase tracking-widest text-text-muted transition-colors hover:border-white/15"
            >
              Cancelar
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
