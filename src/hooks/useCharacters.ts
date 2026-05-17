"use client";
import { useState, useEffect, useCallback } from "react";
import type { Character, FilterState } from "@/types";
import {
  getAllCharacters,
  createCharacter,
  updateCharacter,
  deleteCharacter,
  seedIfEmpty,
} from "@/lib/storage";
import { SAMPLE_CHARACTERS } from "@/data/sampleCharacters";

export function useCharacters() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    seedIfEmpty(SAMPLE_CHARACTERS);
    setCharacters(getAllCharacters());
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const create = useCallback(
    (data: Omit<Character, "id" | "slug" | "createdAt" | "updatedAt">) => {
      const char = createCharacter(data);
      setCharacters(getAllCharacters());
      return char;
    },
    []
  );

  const update = useCallback(
    (id: string, data: Partial<Omit<Character, "id" | "createdAt">>) => {
      const char = updateCharacter(id, data);
      setCharacters(getAllCharacters());
      return char;
    },
    []
  );

  const remove = useCallback((id: string) => {
    deleteCharacter(id);
    setCharacters(getAllCharacters());
  }, []);

  return { characters, loading, refresh, create, update, remove };
}

export function useFilteredCharacters(
  characters: Character[],
  filter: FilterState
) {
  return characters.filter((c) => {
    if (
      filter.search &&
      !c.name.toLowerCase().includes(filter.search.toLowerCase()) &&
      !c.title?.toLowerCase().includes(filter.search.toLowerCase()) &&
      !c.universe?.toLowerCase().includes(filter.search.toLowerCase())
    )
      return false;
    if (filter.universe && c.universe !== filter.universe) return false;
    if (filter.status && c.status !== filter.status) return false;
    return true;
  }).sort((a, b) => {
    if (filter.sortBy === "name") return a.name.localeCompare(b.name);
    if (filter.sortBy === "importanceLevel")
      return b.importanceLevel - a.importanceLevel;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });
}
