"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, Plus, BookOpen, X } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { CharacterCard } from "@/components/characters/CharacterCard";
import { CharacterForm } from "@/components/characters/CharacterForm";
import { Modal } from "@/components/ui/Modal";
import { useCharacters, useFilteredCharacters } from "@/hooks/useCharacters";
import type { Character, FilterState } from "@/types";

const DEFAULT_FILTER: FilterState = {
  search: "",
  universe: "",
  status: "",
  sortBy: "importanceLevel",
};

export default function GalleryPage() {
  const { characters, loading, create, update, remove } = useCharacters();
  const [filter, setFilter] = useState<FilterState>(DEFAULT_FILTER);
  const [editTarget, setEditTarget] = useState<Character | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Character | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useFilteredCharacters(characters, filter);

  const universes = Array.from(new Set(characters.map((c) => c.universe).filter(Boolean)));

  const setF = (key: keyof FilterState, val: string) =>
    setFilter((f) => ({ ...f, [key]: val }));

  const hasActiveFilter =
    filter.search !== "" || filter.universe !== "" || filter.status !== "";

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        {/* ── Page hero ──────────────────────────────────── */}
        <div className="relative overflow-hidden border-b border-white/[0.04] py-16 px-6">
          <div className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(201,169,110,0.05) 0%, transparent 70%)" }} />
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="mb-2 font-display text-[0.6rem] uppercase tracking-[0.35em] text-gold/50">
                Arquivo
              </p>
              <h1 className="font-display text-4xl font-bold text-text-primary sm:text-5xl">
                Galeria de{" "}
                <span style={{
                  background: "linear-gradient(135deg, #e2c898, #c9a96e)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>
                  Personagens
                </span>
              </h1>
              <p className="mt-3 text-text-secondary">
                {characters.length} {characters.length === 1 ? "alma registrada" : "almas registradas"} no arquivo
              </p>
            </motion.div>
          </div>
        </div>

        {/* ── Controls ───────────────────────────────────── */}
        <div className="sticky top-16 z-30 border-b border-white/[0.04] bg-bg-base/90 px-6 py-4 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                value={filter.search}
                onChange={(e) => setF("search", e.target.value)}
                placeholder="Buscar personagens..."
                className="w-full rounded-xl border border-white/[0.07] bg-white/[0.03] py-2.5 pl-9 pr-4 text-sm text-text-primary placeholder-text-muted transition-colors focus:border-gold/25 focus:outline-none focus:bg-white/[0.05]"
              />
              {filter.search && (
                <button onClick={() => setF("search", "")} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary">
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters((s) => !s)}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 font-display text-[0.65rem] uppercase tracking-widest transition-all ${
                showFilters || hasActiveFilter
                  ? "border-gold/25 bg-gold/10 text-gold"
                  : "border-white/[0.07] bg-white/[0.03] text-text-muted hover:border-white/15 hover:text-text-primary"
              }`}
            >
              <SlidersHorizontal size={14} />
              Filtros {hasActiveFilter && <span className="ml-1 h-2 w-2 rounded-full bg-gold" />}
            </button>

            {/* Sort */}
            <select
              value={filter.sortBy}
              onChange={(e) => setF("sortBy", e.target.value)}
              className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2.5 font-display text-[0.65rem] uppercase tracking-wider text-text-muted transition-colors focus:border-gold/25 focus:outline-none"
            >
              <option value="importanceLevel">Por Importância</option>
              <option value="name">Por Nome</option>
              <option value="updatedAt">Mais Recentes</option>
            </select>

            {/* Create button */}
            <button
              onClick={() => setShowCreate(true)}
              className="flex items-center gap-2 rounded-xl border border-gold/20 bg-gold/8 px-4 py-2.5 font-display text-[0.65rem] uppercase tracking-widest text-gold transition-all hover:border-gold/35 hover:bg-gold/15"
            >
              <Plus size={14} />
              Criar
            </button>
          </div>

          {/* Expanded filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mx-auto mt-3 flex max-w-7xl flex-wrap gap-3">
                  <select
                    value={filter.universe}
                    onChange={(e) => setF("universe", e.target.value)}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2 font-display text-[0.65rem] uppercase tracking-wider text-text-muted focus:border-gold/25 focus:outline-none"
                  >
                    <option value="">Todos os Universos</option>
                    {universes.map((u) => <option key={u} value={u!}>{u}</option>)}
                  </select>

                  <select
                    value={filter.status}
                    onChange={(e) => setF("status", e.target.value)}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2 font-display text-[0.65rem] uppercase tracking-wider text-text-muted focus:border-gold/25 focus:outline-none"
                  >
                    <option value="">Todos os Status</option>
                    {["Vivo", "Morto", "Desaparecido", "Lendário", "Desconhecido"].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>

                  {hasActiveFilter && (
                    <button
                      onClick={() => setFilter(DEFAULT_FILTER)}
                      className="flex items-center gap-1.5 rounded-xl border border-white/[0.07] px-3 py-2 font-display text-[0.65rem] uppercase tracking-wider text-text-muted hover:border-red-400/20 hover:text-red-400"
                    >
                      <X size={12} /> Limpar
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Grid ───────────────────────────────────────── */}
        <div className="mx-auto max-w-7xl px-6 py-10">
          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="shimmer h-[420px] rounded-2xl bg-bg-card" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-24 text-center"
            >
              <BookOpen size={40} className="mx-auto mb-4 text-text-muted opacity-30" />
              <h3 className="font-display text-lg text-text-secondary">
                {hasActiveFilter ? "Nenhum personagem encontrado" : "O arquivo está vazio"}
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                {hasActiveFilter
                  ? "Tente ajustar os filtros."
                  : "Crie o primeiro personagem do museu."}
              </p>
              {!hasActiveFilter && (
                <button
                  onClick={() => setShowCreate(true)}
                  className="mt-6 flex items-center gap-2 mx-auto rounded-xl border border-gold/20 bg-gold/8 px-5 py-3 font-display text-xs uppercase tracking-widest text-gold hover:bg-gold/15"
                >
                  <Plus size={15} /> Criar Personagem
                </button>
              )}
            </motion.div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((char, i) => (
                <CharacterCard
                  key={char.id}
                  character={char}
                  index={i}
                  onEdit={setEditTarget}
                  onDelete={setDeleteTarget}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* ── Create Modal ───────────────────────────────── */}
      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Novo Personagem"
        size="xl"
      >
        <CharacterForm
          onSave={(data) => { create(data); setShowCreate(false); }}
          onCancel={() => setShowCreate(false)}
        />
      </Modal>

      {/* ── Edit Modal ─────────────────────────────────── */}
      <Modal
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Editar Personagem"
        size="xl"
      >
        {editTarget && (
          <CharacterForm
            character={editTarget}
            onSave={(data) => { update(editTarget.id, data); setEditTarget(null); }}
            onCancel={() => setEditTarget(null)}
          />
        )}
      </Modal>

      {/* ── Delete Confirm ─────────────────────────────── */}
      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} size="sm">
        {deleteTarget && (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 border border-red-500/20">
              <X size={24} className="text-red-400" />
            </div>
            <h3 className="font-display text-lg text-text-primary">Remover Personagem</h3>
            <p className="mt-2 text-sm text-text-secondary">
              Deseja remover <strong className="text-text-primary">{deleteTarget.name}</strong>?
              Esta ação não pode ser desfeita.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  remove(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="flex-1 rounded-xl bg-red-500/15 py-3 font-display text-xs uppercase tracking-widest text-red-400 transition-colors hover:bg-red-500/25 border border-red-500/20"
              >
                Remover
              </button>
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 rounded-xl border border-white/[0.07] py-3 font-display text-xs uppercase tracking-widest text-text-muted transition-colors hover:border-white/15 hover:text-text-primary"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
