// ─── Core Domain Types ────────────────────────────────────────────────

export type CharacterStatus =
  | "Vivo"
  | "Morto"
  | "Desaparecido"
  | "Lendário"
  | "Desconhecido";

export type RelationType =
  | "aliado"
  | "inimigo"
  | "família"
  | "mentor"
  | "rival"
  | "amor"
  | "dívida"
  | "desconhecido";

export type TimelineEventType =
  | "nascimento"
  | "trauma"
  | "conquista"
  | "perda"
  | "transformação"
  | "batalha"
  | "morte"
  | "outro";

export type ImportanceLevel = 1 | 2 | 3 | 4 | 5;

// ─── Sub-entities ─────────────────────────────────────────────────────

export interface TimelineEvent {
  id: string;
  era: string;          // e.g. "Era das Sombras, Ano 42"
  title: string;
  description: string;
  type: TimelineEventType;
  order: number;        // for sorting
}

export interface Relation {
  id: string;
  characterName: string;
  characterSlug?: string; // link to another character page if they exist
  type: RelationType;
  intensity: 1 | 2 | 3 | 4 | 5;
  description: string;
  avatarUrl?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  description?: string;
}

export interface Quote {
  id: string;
  text: string;
  context?: string; // when/where this was said
}

export interface InventoryItem {
  id: string;
  name: string;
  description?: string;
  rarity?: "comum" | "incomum" | "raro" | "épico" | "lendário";
  isKeyItem?: boolean;
}

export interface Power {
  id: string;
  name: string;
  description: string;
  level?: 1 | 2 | 3 | 4 | 5;
}

// ─── Main Character Entity ─────────────────────────────────────────────

export interface Character {
  id: string;
  slug: string;
  createdAt: string;
  updatedAt: string;

  // Basics
  name: string;
  title?: string;
  archetype?: string;
  universe?: string;        // campaign/world name
  characterClass?: string;  // class/function/role
  race?: string;
  age?: string;
  status: CharacterStatus;

  // Appearance & media
  imageUrl?: string;
  accentColor: string;      // hex color

  // Narrative
  tagline?: string;         // short punchy phrase
  summary?: string;         // 2-3 sentences
  history?: string;         // full lore, markdown-compatible
  personality?: string;
  objective?: string;
  fears?: string[];
  weaknesses?: string[];
  tags?: string[];

  // Systems
  powers: Power[];
  inventory: InventoryItem[];
  allies?: string[];        // simple name list (expandable)
  enemies?: string[];

  // Rich content
  relations: Relation[];
  gallery: GalleryImage[];
  timeline: TimelineEvent[];
  quotes: Quote[];

  // Meta
  soundtrackUrl?: string;
  authorNotes?: string;
  importanceLevel: ImportanceLevel;
}

// ─── Storage types ─────────────────────────────────────────────────────

export interface CharacterStore {
  characters: Character[];
  version: number;
}

// ─── UI helpers ────────────────────────────────────────────────────────

export interface FilterState {
  search: string;
  universe: string;
  status: string;
  sortBy: "name" | "updatedAt" | "importanceLevel";
}
