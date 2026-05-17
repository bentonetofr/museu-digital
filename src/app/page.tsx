"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Plus, Sparkles, Scroll, ChevronDown } from "lucide-react";
import { seedIfEmpty } from "@/lib/storage";
import { SAMPLE_CHARACTERS } from "@/data/sampleCharacters";

export default function HomePage() {
  useEffect(() => {
    seedIfEmpty(SAMPLE_CHARACTERS);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* ── Atmospheric background ─────────────────────────── */}
      <div className="pointer-events-none absolute inset-0">
        {/* Deep background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08080e] via-[#0a0814] to-[#08080e]" />

        {/* Radial glow center */}
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[800px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(201,169,110,0.04) 0%, transparent 70%)" }} />

        {/* Left arcane glow */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[400px] w-[400px]"
          style={{ background: "radial-gradient(circle, rgba(107,79,160,0.05) 0%, transparent 70%)" }} />

        {/* Right glow */}
        <div className="absolute right-0 top-1/3 h-[400px] w-[400px]"
          style={{ background: "radial-gradient(circle, rgba(155,26,42,0.04) 0%, transparent 70%)" }} />

        {/* Floating particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 3 === 0 ? "#c9a96e" : i % 3 === 1 ? "#6b4fa0" : "#9b1a2a",
              opacity: Math.random() * 0.4 + 0.1,
            }}
            animate={{
              y: [0, -(Math.random() * 60 + 20), 0],
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Thin horizontal lines */}
        <div className="absolute top-1/4 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.06), transparent)" }} />
        <div className="absolute top-3/4 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.04), transparent)" }} />
      </div>

      {/* ── Header ────────────────────────────────────────── */}
      <header className="relative z-10 px-6 py-8">
        <motion.div
          className="mx-auto flex max-w-7xl items-center justify-between"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold/20 bg-gold/5">
              <Scroll size={16} className="text-gold" />
            </div>
            <span className="font-display text-xs tracking-[0.3em] text-text-muted uppercase">
              Museu Digital
            </span>
          </div>
          <nav className="flex gap-4">
            <Link href="/gallery" className="font-display text-[0.65rem] uppercase tracking-widest text-text-muted transition-colors hover:text-text-primary">
              Galeria
            </Link>
            <Link href="/create" className="font-display text-[0.65rem] uppercase tracking-widest text-gold/70 transition-colors hover:text-gold">
              + Criar
            </Link>
          </nav>
        </motion.div>
      </header>

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative z-10 flex min-h-[85vh] flex-col items-center justify-center px-6 text-center">

        {/* Pre-title ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8 flex items-center gap-4"
        >
          <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, rgba(201,169,110,0.4))" }} />
          <Sparkles size={14} className="text-gold/50" />
          <span className="font-display text-[0.6rem] uppercase tracking-[0.4em] text-gold/50">
            Portfólio Cinematográfico
          </span>
          <Sparkles size={14} className="text-gold/50" />
          <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, rgba(201,169,110,0.4))" }} />
        </motion.div>

        {/* Main title */}
        <motion.h1
          className="font-display text-5xl font-bold leading-tight sm:text-7xl lg:text-8xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <span
            className="block"
            style={{
              background: "linear-gradient(135deg, #e2c898 0%, #c9a96e 40%, #9a7a45 80%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Museu
          </span>
          <span
            className="block text-4xl sm:text-6xl lg:text-7xl"
            style={{ color: "#ede6da", opacity: 0.9 }}
          >
            de Personagens
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mx-auto mt-6 max-w-xl text-lg text-text-secondary leading-relaxed font-body"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Um arquivo vivo de almas fictícias. Cada personagem é uma exposição —
          história, poderes, relações e memórias preservadas com a atenção
          que todo criador merece dar às suas criações.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <Link
            href="/gallery"
            className="group flex items-center gap-3 rounded-2xl border px-8 py-4 font-display text-xs uppercase tracking-widest transition-all duration-300"
            style={{
              background: "rgba(201,169,110,0.08)",
              borderColor: "rgba(201,169,110,0.25)",
              color: "#c9a96e",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.background = "rgba(201,169,110,0.15)";
              el.style.borderColor = "rgba(201,169,110,0.45)";
              el.style.boxShadow = "0 0 30px rgba(201,169,110,0.15)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.background = "rgba(201,169,110,0.08)";
              el.style.borderColor = "rgba(201,169,110,0.25)";
              el.style.boxShadow = "none";
            }}
          >
            <BookOpen size={16} />
            Entrar no Museu
          </Link>

          <Link
            href="/create"
            className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] px-8 py-4 font-display text-xs uppercase tracking-widest text-text-secondary transition-all duration-300 hover:border-white/15 hover:text-text-primary"
          >
            <Plus size={16} />
            Criar Personagem
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-16 flex gap-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          {[
            { label: "Personagens", value: "∞" },
            { label: "Universos", value: "∞" },
            { label: "Histórias", value: "∞" },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="font-display text-2xl text-gold/70">{value}</div>
              <div className="mt-1 font-display text-[0.6rem] uppercase tracking-widest text-text-muted">{label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-8 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={18} className="text-text-muted" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Feature section ───────────────────────────────── */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-12 text-center">
          <div className="ornament mb-4"><span className="font-display text-[0.65rem] uppercase tracking-widest">Exposições</span></div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              className="glass rounded-2xl p-6 border-animated"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ borderColor: "rgba(201,169,110,0.1)" }}
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ background: `${feat.color}15`, border: `1px solid ${feat.color}25` }}>
                <feat.icon size={18} style={{ color: feat.color }} />
              </div>
              <h3 className="mb-2 font-display text-sm font-semibold text-text-primary">{feat.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{feat.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}

const FEATURES = [
  {
    title: "Páginas Cinematográficas",
    description: "Cada personagem tem sua própria página com hero, galeria, poderes e história completa.",
    color: "#c9a96e",
    icon: BookOpen,
  },
  {
    title: "Linha do Tempo",
    description: "Eventos cronológicos da vida do personagem com tipos visuais distintos.",
    color: "#6b4fa0",
    icon: Scroll,
  },
  {
    title: "Teia de Relações",
    description: "Mapa visual de conexões — aliados, rivais, amores, dívidas e inimigos.",
    color: "#9b1a2a",
    icon: Sparkles,
  },
  {
    title: "Galeria de Artes",
    description: "Imagens em lightbox com títulos e descrições para cada ilustração.",
    color: "#4ade80",
    icon: BookOpen,
  },
  {
    title: "Exportação Visual",
    description: "Gere fichas visuais prontas para impressão com um clique.",
    color: "#60a5fa",
    icon: Plus,
  },
  {
    title: "localStorage + Supabase-ready",
    description: "Dados persistentes localmente, estrutura preparada para migração em nuvem.",
    color: "#f59e0b",
    icon: Sparkles,
  },
];
