import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

export function colorWithOpacity(hex: string, opacity: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return `rgba(201,169,110,${opacity})`;
  return `rgba(${rgb.r},${rgb.g},${rgb.b},${opacity})`;
}

export const STATUS_COLORS: Record<string, string> = {
  Vivo: "#4ade80",
  Morto: "#ef4444",
  Desaparecido: "#facc15",
  Lendário: "#c9a96e",
  Desconhecido: "#94a3b8",
};

export const RELATION_COLORS: Record<string, string> = {
  aliado: "#4ade80",
  inimigo: "#ef4444",
  família: "#60a5fa",
  mentor: "#a78bfa",
  rival: "#fb923c",
  amor: "#f472b6",
  dívida: "#facc15",
  desconhecido: "#94a3b8",
};

export const TIMELINE_COLORS: Record<string, string> = {
  nascimento: "#60a5fa",
  trauma: "#ef4444",
  conquista: "#4ade80",
  perda: "#94a3b8",
  transformação: "#a78bfa",
  batalha: "#fb923c",
  morte: "#1f2937",
  outro: "#c9a96e",
};

export const RARITY_COLORS: Record<string, string> = {
  comum: "#94a3b8",
  incomum: "#4ade80",
  raro: "#60a5fa",
  épico: "#a78bfa",
  lendário: "#c9a96e",
};
