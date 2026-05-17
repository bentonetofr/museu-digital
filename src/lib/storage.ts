import type { Character, CharacterStore } from "@/types";
import { generateId, generateSlug } from "./utils";

const STORAGE_KEY = "museu_digital_v1";
const STORE_VERSION = 1;

// ─── Low-level store ops ────────────────────────────────────────────────

function readStore(): CharacterStore {
  if (typeof window === "undefined") return { characters: [], version: STORE_VERSION };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { characters: [], version: STORE_VERSION };
    const parsed = JSON.parse(raw) as CharacterStore;
    return parsed;
  } catch {
    return { characters: [], version: STORE_VERSION };
  }
}

function writeStore(store: CharacterStore): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

// ─── Public CRUD API ────────────────────────────────────────────────────
// These function signatures mirror what a Supabase client would expose,
// making future migration straightforward.

export function getAllCharacters(): Character[] {
  return readStore().characters.sort((a, b) => {
    // sort by importance desc, then name asc
    if (b.importanceLevel !== a.importanceLevel)
      return b.importanceLevel - a.importanceLevel;
    return a.name.localeCompare(b.name);
  });
}

export function getCharacterBySlug(slug: string): Character | null {
  const store = readStore();
  return store.characters.find((c) => c.slug === slug) ?? null;
}

export function getCharacterById(id: string): Character | null {
  const store = readStore();
  return store.characters.find((c) => c.id === id) ?? null;
}

export function createCharacter(
  data: Omit<Character, "id" | "slug" | "createdAt" | "updatedAt">
): Character {
  const store = readStore();
  const now = new Date().toISOString();
  const baseSlug = generateSlug(data.name);
  // ensure slug uniqueness
  let slug = baseSlug;
  let counter = 1;
  while (store.characters.some((c) => c.slug === slug)) {
    slug = `${baseSlug}-${counter++}`;
  }
  const character: Character = {
    ...data,
    id: generateId(),
    slug,
    createdAt: now,
    updatedAt: now,
  };
  store.characters.push(character);
  writeStore(store);
  return character;
}

export function updateCharacter(
  id: string,
  data: Partial<Omit<Character, "id" | "createdAt">>
): Character | null {
  const store = readStore();
  const index = store.characters.findIndex((c) => c.id === id);
  if (index === -1) return null;
  const updated: Character = {
    ...store.characters[index],
    ...data,
    id,
    updatedAt: new Date().toISOString(),
  };
  store.characters[index] = updated;
  writeStore(store);
  return updated;
}

export function deleteCharacter(id: string): boolean {
  const store = readStore();
  const index = store.characters.findIndex((c) => c.id === id);
  if (index === -1) return false;
  store.characters.splice(index, 1);
  writeStore(store);
  return true;
}

export function seedIfEmpty(characters: Character[]): void {
  const store = readStore();
  if (store.characters.length === 0) {
    store.characters = characters;
    writeStore(store);
  }
}
