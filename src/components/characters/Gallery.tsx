"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import type { GalleryImage } from "@/types";

interface GalleryProps {
  images: GalleryImage[];
}

export function Gallery({ images }: GalleryProps) {
  const [selected, setSelected] = useState<number | null>(null);

  if (images.length === 0) {
    return (
      <p className="py-8 text-center text-text-muted italic">
        Nenhuma imagem na galeria.
      </p>
    );
  }

  const prev = () =>
    setSelected((s) => (s === null ? null : (s - 1 + images.length) % images.length));
  const next = () =>
    setSelected((s) => (s === null ? null : (s + 1) % images.length));

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((img, i) => (
          <motion.button
            key={img.id}
            onClick={() => setSelected(i)}
            className="group relative aspect-square overflow-hidden rounded-xl border border-white/[0.05]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            whileHover={{ scale: 1.02 }}
          >
            <div
              className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url(${img.url})` }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <ZoomIn size={24} className="text-white" />
              {img.title && (
                <p className="mt-2 px-2 text-center font-display text-xs uppercase tracking-wider text-white">
                  {img.title}
                </p>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-h-[85vh] max-w-4xl w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[selected].url}
                alt={images[selected].title}
                className="max-h-[75vh] w-full rounded-xl object-contain"
              />

              {images[selected].title && (
                <div className="mt-4 text-center">
                  <p className="font-display text-sm uppercase tracking-widest text-gold">
                    {images[selected].title}
                  </p>
                  {images[selected].description && (
                    <p className="mt-1 text-sm text-text-secondary">
                      {images[selected].description}
                    </p>
                  )}
                </div>
              )}

              {/* Controls */}
              <button
                onClick={() => setSelected(null)}
                className="absolute -right-4 -top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X size={16} />
              </button>

              {images.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); prev(); }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); next(); }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              <div className="mt-2 flex justify-center gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelected(i)}
                    className="h-1.5 w-1.5 rounded-full transition-all"
                    style={{
                      background: i === selected ? "#c9a96e" : "rgba(255,255,255,0.2)",
                      width: i === selected ? "1.5rem" : "0.375rem",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
