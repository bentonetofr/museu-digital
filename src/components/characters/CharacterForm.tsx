"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Save, ChevronDown, ChevronUp } from "lucide-react";
import type {
  Character,
  CharacterStatus,
  Power,
  InventoryItem,
  Relation,
  GalleryImage,
  TimelineEvent,
  Quote,
  RelationType,
  TimelineEventType,
} from "@/types";
import { generateId } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";

type FormData = Omit<Character, "id" | "slug" | "createdAt" | "updatedAt">;

function makeDefault(): FormData {
  return {
    name: "",
    title: "",
    archetype: "",
    universe: "",
    characterClass: "",
    race: "",
    age: "",
    status: "Vivo",
    imageUrl: "",
    accentColor: "#c9a96e",
    tagline: "",
    summary: "",
    history: "",
    personality: "",
    objective: "",
    fears: [],
    weaknesses: [],
    tags: [],
    powers: [],
    inventory: [],
    allies: [],
    enemies: [],
    relations: [],
    gallery: [],
    timeline: [],
    quotes: [],
    soundtrackUrl: "",
    authorNotes: "",
    importanceLevel: 3,
  };
}

function fromCharacter(char: Character): FormData {
  const { id, slug, createdAt, updatedAt, ...rest } = char;
  return rest;
}

const STATUSES: CharacterStatus[] = ["Vivo", "Morto", "Desaparecido", "Lendário", "Desconhecido"];
const RELATION_TYPES: RelationType[] = ["aliado", "inimigo", "família", "mentor", "rival", "amor", "dívida", "desconhecido"];
const TIMELINE_TYPES: TimelineEventType[] = ["nascimento", "trauma", "conquista", "perda", "transformação", "batalha", "morte", "outro"];

interface SectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function Section({ title, children, defaultOpen = false }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02]">
      <button
        type="button"
        className="flex w-full items-center justify-between px-5 py-4 text-left"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="font-display text-xs uppercase tracking-widest text-gold/80">{title}</span>
        {open ? <ChevronUp size={16} className="text-text-muted" /> : <ChevronDown size={16} className="text-text-muted" />}
      </button>
      {open && <div className="border-t border-white/[0.04] px-5 pb-5 pt-4">{children}</div>}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-text-primary placeholder-text-muted transition-colors focus:border-gold/30 focus:bg-white/[0.05] focus:outline-none";
const labelClass = "mb-1.5 block font-display text-[0.65rem] uppercase tracking-widest text-text-muted";

interface CharacterFormProps {
  character?: Character;
  onSave: (data: FormData) => void;
  onCancel?: () => void;
}

export function CharacterForm({ character, onSave, onCancel }: CharacterFormProps) {
  const [form, setForm] = useState<FormData>(
    character ? fromCharacter(character) : makeDefault()
  );

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  // ─── List helpers ──────────────────────────────────────────────────────────

  const addStringItem = (key: "fears" | "weaknesses" | "tags" | "allies" | "enemies") =>
    set(key, [...(form[key] ?? []), ""]);

  const updateStringItem = (
    key: "fears" | "weaknesses" | "tags" | "allies" | "enemies",
    idx: number,
    val: string
  ) => {
    const arr = [...(form[key] ?? [])];
    arr[idx] = val;
    set(key, arr);
  };

  const removeStringItem = (
    key: "fears" | "weaknesses" | "tags" | "allies" | "enemies",
    idx: number
  ) => {
    const arr = [...(form[key] ?? [])];
    arr.splice(idx, 1);
    set(key, arr);
  };

  // Powers
  const addPower = () =>
    set("powers", [...form.powers, { id: generateId(), name: "", description: "", level: 3 }]);
  const updatePower = (idx: number, field: keyof Power, val: unknown) => {
    const arr = [...form.powers];
    arr[idx] = { ...arr[idx], [field]: val };
    set("powers", arr);
  };
  const removePower = (idx: number) => {
    const arr = [...form.powers];
    arr.splice(idx, 1);
    set("powers", arr);
  };

  // Inventory
  const addItem = () =>
    set("inventory", [...form.inventory, { id: generateId(), name: "", description: "", rarity: "comum", isKeyItem: false }]);
  const updateItem = (idx: number, field: keyof InventoryItem, val: unknown) => {
    const arr = [...form.inventory];
    arr[idx] = { ...arr[idx], [field]: val };
    set("inventory", arr);
  };
  const removeItem = (idx: number) => {
    const arr = [...form.inventory];
    arr.splice(idx, 1);
    set("inventory", arr);
  };

  // Relations
  const addRelation = () =>
    set("relations", [...form.relations, { id: generateId(), characterName: "", type: "aliado", intensity: 3, description: "" }]);
  const updateRelation = (idx: number, field: keyof Relation, val: unknown) => {
    const arr = [...form.relations];
    arr[idx] = { ...arr[idx], [field]: val };
    set("relations", arr);
  };
  const removeRelation = (idx: number) => {
    const arr = [...form.relations];
    arr.splice(idx, 1);
    set("relations", arr);
  };

  // Gallery
  const addGalleryImage = () =>
    set("gallery", [...form.gallery, { id: generateId(), url: "", title: "", description: "" }]);
  const updateGalleryImage = (idx: number, field: keyof GalleryImage, val: string) => {
    const arr = [...form.gallery];
    arr[idx] = { ...arr[idx], [field]: val };
    set("gallery", arr);
  };
  const removeGalleryImage = (idx: number) => {
    const arr = [...form.gallery];
    arr.splice(idx, 1);
    set("gallery", arr);
  };

  // Timeline
  const addTimelineEvent = () =>
    set("timeline", [...form.timeline, { id: generateId(), era: "", title: "", description: "", type: "outro", order: form.timeline.length + 1 }]);
  const updateTimeline = (idx: number, field: keyof TimelineEvent, val: unknown) => {
    const arr = [...form.timeline];
    arr[idx] = { ...arr[idx], [field]: val };
    set("timeline", arr);
  };
  const removeTimeline = (idx: number) => {
    const arr = [...form.timeline];
    arr.splice(idx, 1);
    set("timeline", arr);
  };

  // Quotes
  const addQuote = () =>
    set("quotes", [...form.quotes, { id: generateId(), text: "", context: "" }]);
  const updateQuote = (idx: number, field: keyof Quote, val: string) => {
    const arr = [...form.quotes];
    arr[idx] = { ...arr[idx], [field]: val };
    set("quotes", arr);
  };
  const removeQuote = (idx: number) => {
    const arr = [...form.quotes];
    arr.splice(idx, 1);
    set("quotes", arr);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("O nome é obrigatório.");
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* ── Básico ─────────────────────────────────────────── */}
      <Section title="Informações Básicas" defaultOpen>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass}>Nome *</label>
            <input className={inputClass} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Nome do personagem" required />
          </div>
          <div>
            <label className={labelClass}>Título</label>
            <input className={inputClass} value={form.title ?? ""} onChange={(e) => set("title", e.target.value)} placeholder="O Guardião das Cinzas" />
          </div>
          <div>
            <label className={labelClass}>Arquétipo</label>
            <input className={inputClass} value={form.archetype ?? ""} onChange={(e) => set("archetype", e.target.value)} placeholder="Antigo Protetor" />
          </div>
          <div>
            <label className={labelClass}>Universo / Campanha</label>
            <input className={inputClass} value={form.universe ?? ""} onChange={(e) => set("universe", e.target.value)} placeholder="Alhterium" />
          </div>
          <div>
            <label className={labelClass}>Classe / Função</label>
            <input className={inputClass} value={form.characterClass ?? ""} onChange={(e) => set("characterClass", e.target.value)} placeholder="Paladino" />
          </div>
          <div>
            <label className={labelClass}>Raça / Espécie</label>
            <input className={inputClass} value={form.race ?? ""} onChange={(e) => set("race", e.target.value)} placeholder="Meio-elfo" />
          </div>
          <div>
            <label className={labelClass}>Idade</label>
            <input className={inputClass} value={form.age ?? ""} onChange={(e) => set("age", e.target.value)} placeholder="312 anos" />
          </div>
          <div>
            <label className={labelClass}>Status</label>
            <select className={inputClass} value={form.status} onChange={(e) => set("status", e.target.value as CharacterStatus)}>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>URL da Imagem Principal</label>
            <input className={inputClass} value={form.imageUrl ?? ""} onChange={(e) => set("imageUrl", e.target.value)} placeholder="https://..." />
          </div>
          <div>
            <label className={labelClass}>Cor de Destaque</label>
            <div className="flex gap-2">
              <input type="color" className="h-9 w-12 cursor-pointer rounded-lg border border-white/[0.08] bg-transparent p-1" value={form.accentColor} onChange={(e) => set("accentColor", e.target.value)} />
              <input className={inputClass} value={form.accentColor} onChange={(e) => set("accentColor", e.target.value)} placeholder="#c9a96e" />
            </div>
          </div>
          <div>
            <label className={labelClass}>Importância (1-5)</label>
            <input type="range" min={1} max={5} value={form.importanceLevel} onChange={(e) => set("importanceLevel", parseInt(e.target.value) as 1|2|3|4|5)} className="w-full accent-gold" />
            <div className="text-center text-xs text-text-muted">{form.importanceLevel}</div>
          </div>
        </div>
      </Section>

      {/* ── Narrativa ───────────────────────────────────────── */}
      <Section title="Narrativa">
        <div className="space-y-4">
          <div>
            <label className={labelClass}>Frase Marcante</label>
            <input className={inputClass} value={form.tagline ?? ""} onChange={(e) => set("tagline", e.target.value)} placeholder="Não sou o herói que sobreviveu..." />
          </div>
          <div>
            <label className={labelClass}>Resumo Curto</label>
            <textarea className={inputClass} rows={3} value={form.summary ?? ""} onChange={(e) => set("summary", e.target.value)} placeholder="2-3 frases sobre o personagem" />
          </div>
          <div>
            <label className={labelClass}>História Completa</label>
            <textarea className={inputClass} rows={8} value={form.history ?? ""} onChange={(e) => set("history", e.target.value)} placeholder="Lore detalhado..." />
          </div>
          <div>
            <label className={labelClass}>Personalidade</label>
            <textarea className={inputClass} rows={3} value={form.personality ?? ""} onChange={(e) => set("personality", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Objetivo</label>
            <textarea className={inputClass} rows={2} value={form.objective ?? ""} onChange={(e) => set("objective", e.target.value)} />
          </div>
        </div>
      </Section>

      {/* ── Medos e Fraquezas ──────────────────────────────── */}
      <Section title="Medos & Fraquezas">
        <div className="space-y-4">
          {(["fears", "weaknesses"] as const).map((key) => (
            <div key={key}>
              <label className={labelClass}>{key === "fears" ? "Medos" : "Fraquezas"}</label>
              <div className="space-y-2">
                {(form[key] ?? []).map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input className={inputClass} value={item} onChange={(e) => updateStringItem(key, idx, e.target.value)} />
                    <button type="button" onClick={() => removeStringItem(key, idx)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
                  </div>
                ))}
                <button type="button" onClick={() => addStringItem(key)} className="flex items-center gap-1.5 text-xs text-gold/70 hover:text-gold"><Plus size={14} /> Adicionar</button>
              </div>
            </div>
          ))}
          <div>
            <label className={labelClass}>Tags</label>
            <div className="space-y-2">
              {(form.tags ?? []).map((tag, idx) => (
                <div key={idx} className="flex gap-2">
                  <input className={inputClass} value={tag} onChange={(e) => updateStringItem("tags", idx, e.target.value)} placeholder="paladino, sombra..." />
                  <button type="button" onClick={() => removeStringItem("tags", idx)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
                </div>
              ))}
              <button type="button" onClick={() => addStringItem("tags")} className="flex items-center gap-1.5 text-xs text-gold/70 hover:text-gold"><Plus size={14} /> Adicionar tag</button>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Poderes ─────────────────────────────────────────── */}
      <Section title="Poderes">
        <div className="space-y-4">
          {form.powers.map((power, idx) => (
            <div key={power.id} className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-3 space-y-2">
              <div className="flex gap-2">
                <input className={inputClass} value={power.name} onChange={(e) => updatePower(idx, "name", e.target.value)} placeholder="Nome do poder" />
                <select className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 text-sm text-text-primary" value={power.level} onChange={(e) => updatePower(idx, "level", parseInt(e.target.value))}>
                  {[1,2,3,4,5].map((l) => <option key={l} value={l}>Nv {l}</option>)}
                </select>
                <button type="button" onClick={() => removePower(idx)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
              </div>
              <textarea className={inputClass} rows={2} value={power.description} onChange={(e) => updatePower(idx, "description", e.target.value)} placeholder="Descrição do poder" />
            </div>
          ))}
          <button type="button" onClick={addPower} className="flex items-center gap-1.5 text-xs text-gold/70 hover:text-gold"><Plus size={14} /> Adicionar poder</button>
        </div>
      </Section>

      {/* ── Inventário ──────────────────────────────────────── */}
      <Section title="Inventário">
        <div className="space-y-4">
          {form.inventory.map((item, idx) => (
            <div key={item.id} className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-3 space-y-2">
              <div className="flex gap-2">
                <input className={`${inputClass} flex-1`} value={item.name} onChange={(e) => updateItem(idx, "name", e.target.value)} placeholder="Nome do item" />
                <select className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 text-sm text-text-primary" value={item.rarity} onChange={(e) => updateItem(idx, "rarity", e.target.value)}>
                  {["comum","incomum","raro","épico","lendário"].map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <button type="button" onClick={() => removeItem(idx)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
              </div>
              <textarea className={inputClass} rows={1} value={item.description ?? ""} onChange={(e) => updateItem(idx, "description", e.target.value)} placeholder="Descrição" />
              <label className="flex items-center gap-2 text-xs text-text-muted cursor-pointer">
                <input type="checkbox" checked={item.isKeyItem} onChange={(e) => updateItem(idx, "isKeyItem", e.target.checked)} className="accent-gold" />
                Item chave
              </label>
            </div>
          ))}
          <button type="button" onClick={addItem} className="flex items-center gap-1.5 text-xs text-gold/70 hover:text-gold"><Plus size={14} /> Adicionar item</button>
        </div>
      </Section>

      {/* ── Relações ────────────────────────────────────────── */}
      <Section title="Relações">
        <div className="space-y-4">
          {form.relations.map((rel, idx) => (
            <div key={rel.id} className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-3 space-y-2">
              <div className="flex gap-2">
                <input className={`${inputClass} flex-1`} value={rel.characterName} onChange={(e) => updateRelation(idx, "characterName", e.target.value)} placeholder="Nome do personagem" />
                <select className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 text-sm text-text-primary" value={rel.type} onChange={(e) => updateRelation(idx, "type", e.target.value)}>
                  {RELATION_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                <button type="button" onClick={() => removeRelation(idx)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
              </div>
              <div className="flex gap-2">
                <input className={inputClass} value={rel.characterSlug ?? ""} onChange={(e) => updateRelation(idx, "characterSlug", e.target.value)} placeholder="slug-do-personagem (opcional)" />
                <select className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 text-sm text-text-primary" value={rel.intensity} onChange={(e) => updateRelation(idx, "intensity", parseInt(e.target.value))}>
                  {[1,2,3,4,5].map((l) => <option key={l} value={l}>Int {l}</option>)}
                </select>
              </div>
              <textarea className={inputClass} rows={2} value={rel.description} onChange={(e) => updateRelation(idx, "description", e.target.value)} placeholder="Descrição da relação" />
            </div>
          ))}
          <button type="button" onClick={addRelation} className="flex items-center gap-1.5 text-xs text-gold/70 hover:text-gold"><Plus size={14} /> Adicionar relação</button>
        </div>
      </Section>

      {/* ── Galeria ─────────────────────────────────────────── */}
      <Section title="Galeria de Imagens">
        <div className="space-y-4">
          {form.gallery.map((img, idx) => (
            <div key={img.id} className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-3 space-y-2">
              <div className="flex gap-2">
                <input className={`${inputClass} flex-1`} value={img.url} onChange={(e) => updateGalleryImage(idx, "url", e.target.value)} placeholder="https://..." />
                <button type="button" onClick={() => removeGalleryImage(idx)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
              </div>
              <input className={inputClass} value={img.title} onChange={(e) => updateGalleryImage(idx, "title", e.target.value)} placeholder="Título da imagem" />
              <input className={inputClass} value={img.description ?? ""} onChange={(e) => updateGalleryImage(idx, "description", e.target.value)} placeholder="Descrição (opcional)" />
            </div>
          ))}
          <button type="button" onClick={addGalleryImage} className="flex items-center gap-1.5 text-xs text-gold/70 hover:text-gold"><Plus size={14} /> Adicionar imagem</button>
        </div>
      </Section>

      {/* ── Linha do Tempo ──────────────────────────────────── */}
      <Section title="Linha do Tempo">
        <div className="space-y-4">
          {form.timeline.map((ev, idx) => (
            <div key={ev.id} className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-3 space-y-2">
              <div className="flex gap-2">
                <input className={`${inputClass} flex-1`} value={ev.era} onChange={(e) => updateTimeline(idx, "era", e.target.value)} placeholder="Era / Data" />
                <select className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 text-sm text-text-primary" value={ev.type} onChange={(e) => updateTimeline(idx, "type", e.target.value)}>
                  {TIMELINE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                <button type="button" onClick={() => removeTimeline(idx)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
              </div>
              <input className={inputClass} value={ev.title} onChange={(e) => updateTimeline(idx, "title", e.target.value)} placeholder="Título do evento" />
              <textarea className={inputClass} rows={2} value={ev.description} onChange={(e) => updateTimeline(idx, "description", e.target.value)} placeholder="Descrição" />
              <input type="number" className={inputClass} value={ev.order} onChange={(e) => updateTimeline(idx, "order", parseInt(e.target.value))} placeholder="Ordem (número)" />
            </div>
          ))}
          <button type="button" onClick={addTimelineEvent} className="flex items-center gap-1.5 text-xs text-gold/70 hover:text-gold"><Plus size={14} /> Adicionar evento</button>
        </div>
      </Section>

      {/* ── Falas ───────────────────────────────────────────── */}
      <Section title="Falas Marcantes">
        <div className="space-y-4">
          {form.quotes.map((q, idx) => (
            <div key={q.id} className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-3 space-y-2">
              <div className="flex gap-2">
                <textarea className={`${inputClass} flex-1`} rows={2} value={q.text} onChange={(e) => updateQuote(idx, "text", e.target.value)} placeholder="A fala..." />
                <button type="button" onClick={() => removeQuote(idx)} className="self-start text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
              </div>
              <input className={inputClass} value={q.context ?? ""} onChange={(e) => updateQuote(idx, "context", e.target.value)} placeholder="Contexto (quando/onde foi dito)" />
            </div>
          ))}
          <button type="button" onClick={addQuote} className="flex items-center gap-1.5 text-xs text-gold/70 hover:text-gold"><Plus size={14} /> Adicionar fala</button>
        </div>
      </Section>

      {/* ── Meta ────────────────────────────────────────────── */}
      <Section title="Extras & Notas do Autor">
        <div className="space-y-4">
          {(["allies", "enemies"] as const).map((key) => (
            <div key={key}>
              <label className={labelClass}>{key === "allies" ? "Aliados (nomes)" : "Inimigos (nomes)"}</label>
              <div className="space-y-2">
                {(form[key] ?? []).map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input className={inputClass} value={item} onChange={(e) => updateStringItem(key, idx, e.target.value)} />
                    <button type="button" onClick={() => removeStringItem(key, idx)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
                  </div>
                ))}
                <button type="button" onClick={() => addStringItem(key)} className="flex items-center gap-1.5 text-xs text-gold/70 hover:text-gold"><Plus size={14} /> Adicionar</button>
              </div>
            </div>
          ))}
          <div>
            <label className={labelClass}>Trilha Sonora (URL)</label>
            <input className={inputClass} value={form.soundtrackUrl ?? ""} onChange={(e) => set("soundtrackUrl", e.target.value)} placeholder="https://youtube.com/..." />
          </div>
          <div>
            <label className={labelClass}>Notas do Autor</label>
            <textarea className={inputClass} rows={4} value={form.authorNotes ?? ""} onChange={(e) => set("authorNotes", e.target.value)} placeholder="Inspirações, contexto de criação..." />
          </div>
        </div>
      </Section>

      {/* ── Actions ────────────────────────────────────────── */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gold/15 py-3 font-display text-xs uppercase tracking-widest text-gold transition-all hover:bg-gold/25 border border-gold/25"
        >
          <Save size={16} />
          {character ? "Salvar Alterações" : "Criar Personagem"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-white/[0.06] px-6 font-display text-xs uppercase tracking-widest text-text-muted transition-colors hover:border-white/10 hover:text-text-primary"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
