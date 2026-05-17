"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { CharacterForm } from "@/components/characters/CharacterForm";
import { useCharacters } from "@/hooks/useCharacters";

export default function CreatePage() {
  const { create } = useCharacters();
  const router = useRouter();

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        {/* Page header */}
        <div className="relative overflow-hidden border-b border-white/[0.04] py-12 px-6">
          <div className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(107,79,160,0.05) 0%, transparent 70%)" }} />
          <div className="mx-auto max-w-3xl">
            <Link
              href="/gallery"
              className="mb-6 flex items-center gap-2 font-display text-[0.65rem] uppercase tracking-widest text-text-muted transition-colors hover:text-text-primary"
            >
              <ArrowLeft size={14} /> Voltar à Galeria
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-2 font-display text-[0.6rem] uppercase tracking-[0.35em] text-gold/50">
                Arquivo
              </p>
              <h1 className="font-display text-3xl font-bold text-text-primary sm:text-4xl">
                Novo{" "}
                <span style={{
                  background: "linear-gradient(135deg, #e2c898, #c9a96e)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>
                  Personagem
                </span>
              </h1>
              <p className="mt-2 text-sm text-text-secondary">
                Preencha as informações para adicionar uma nova alma ao arquivo.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Form */}
        <div className="mx-auto max-w-3xl px-6 py-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <CharacterForm
              onSave={(data) => {
                const char = create(data);
                router.push(`/characters/${char.slug}`);
              }}
              onCancel={() => router.push("/gallery")}
            />
          </motion.div>
        </div>
      </main>
    </>
  );
}
