"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_PREMIUM } from "@/lib/animations";
import type { PhotoEdition } from "@/data/mock";

interface PhotoGalleryProps {
  photos: PhotoEdition[];
  /** Nom de la galerie, lu par les lecteurs d'écran à l'ouverture. */
  label: string;
  className?: string;
}

/** Glissement horizontal entre deux photos, dans le sens de la navigation. */
const glissement = {
  enter: (sens: number) => ({ x: sens >= 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (sens: number) => ({ x: sens >= 0 ? -60 : 60, opacity: 0 }),
};

/**
 * Répartit les photos en colonnes d'après leurs proportions : chaque photo va
 * dans la colonne la plus courte, pour que les colonnes finissent à peu près à
 * la même hauteur. L'ordre de lecture reste celui de la liste, ligne par ligne.
 */
function repartir(photos: PhotoEdition[], n: number) {
  const hauteurs = new Array<number>(n).fill(0);
  const colonnes = Array.from(
    { length: n },
    () => [] as { photo: PhotoEdition; index: number }[],
  );
  photos.forEach((photo, index) => {
    let k = 0;
    for (let j = 1; j < n; j++) if (hauteurs[j] < hauteurs[k] - 1e-6) k = j;
    colonnes[k].push({ photo, index });
    hauteurs[k] += photo.height / photo.width + 0.05; // 0,05 ≈ l'espace entre deux photos
  });
  return colonnes;
}

/**
 * Mur de photos (colonnes équilibrées, proportions d'origine) et visionneuse plein écran :
 * flèches du clavier, Échap pour fermer, glisser du doigt sur mobile.
 */
export function PhotoGallery({ photos, label, className }: PhotoGalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const [sens, setSens] = useState(0);
  // La visionneuse est rendue dans <body> : hors des sections (et de leurs
  // z-index), elle passe au-dessus de la barre de navigation.
  const [monte, setMonte] = useState(false);
  useEffect(() => setMonte(true), []);
  const declencheur = useRef<HTMLElement | null>(null);
  const boutonFermer = useRef<HTMLButtonElement>(null);
  const dialogue = useRef<HTMLDivElement>(null);
  const ouvert = index !== null;

  const fermer = useCallback(() => setIndex(null), []);
  const aller = useCallback(
    (delta: number) => {
      setSens(delta);
      setIndex((i) =>
        i === null ? i : (i + delta + photos.length) % photos.length,
      );
    },
    [photos.length],
  );

  // Pendant l'ouverture : clavier, page figée, focus dans la visionneuse.
  useEffect(() => {
    if (!ouvert) return;
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === "Escape") fermer();
      else if (e.key === "ArrowRight") aller(1);
      else if (e.key === "ArrowLeft") aller(-1);
    };
    const debordement = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", surTouche);
    boutonFermer.current?.focus();
    return () => {
      window.removeEventListener("keydown", surTouche);
      document.body.style.overflow = debordement;
      declencheur.current?.focus();
    };
  }, [ouvert, fermer, aller]);

  // Garde la tabulation à l'intérieur de la visionneuse.
  const pieger = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !dialogue.current) return;
    const boutons = Array.from(
      dialogue.current.querySelectorAll<HTMLElement>("button:not([disabled])"),
    ).filter((b) => b.offsetParent !== null);
    if (boutons.length === 0) return;
    const premier = boutons[0];
    const dernier = boutons[boutons.length - 1];
    if (e.shiftKey && document.activeElement === premier) {
      e.preventDefault();
      dernier.focus();
    } else if (!e.shiftKey && document.activeElement === dernier) {
      e.preventDefault();
      premier.focus();
    }
  };

  const courante = index !== null ? photos[index] : null;
  const voisines =
    index !== null
      ? [
          photos[(index + 1) % photos.length],
          photos[(index - 1 + photos.length) % photos.length],
        ]
      : [];

  const boutonNav =
    "flex items-center justify-center w-12 h-12 rounded-full border border-white/15 bg-night-950/40 text-white/80 transition-colors duration-300 hover:text-white hover:border-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

  return (
    <>
      {/* 2 colonnes sur mobile et tablette, 3 sur grand écran. */}
      {[2, 3].map((n) => (
        <div
          key={n}
          className={cn(
            "gap-3 md:gap-5",
            n === 2 ? "flex lg:hidden" : "hidden lg:flex",
            className,
          )}
        >
          {repartir(photos, n).map((colonne, k) => (
            <div
              key={k}
              className="flex min-w-0 flex-1 flex-col gap-3 md:gap-5"
            >
              {colonne.map(({ photo: p, index: i }) => (
                <motion.button
                  key={p.src}
                  type="button"
                  onClick={(e) => {
                    declencheur.current = e.currentTarget;
                    setSens(0);
                    setIndex(i);
                  }}
                  aria-label={`Agrandir : ${p.alt}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.7,
                    ease: EASE_PREMIUM,
                    delay: k * 0.06,
                  }}
                  className="group relative block w-full overflow-hidden rounded-xl bg-night-950/5 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Image
                    src={p.src}
                    alt=""
                    width={p.width}
                    height={p.height}
                    sizes={n === 3 ? "(min-width: 1280px) 400px, 33vw" : "50vw"}
                    className="block w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-night-950/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-night-950 opacity-0 translate-y-1 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"
                  >
                    <Expand size={15} />
                  </span>
                </motion.button>
              ))}
            </div>
          ))}
        </div>
      ))}

      {monte &&
        createPortal(
          <AnimatePresence>
            {courante && index !== null && (
              <motion.div
                key="visionneuse"
                ref={dialogue}
                role="dialog"
                aria-modal="true"
                aria-label={label}
                onKeyDown={pieger}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-modal flex flex-col bg-night-950/95 backdrop-blur-md"
              >
                {/* Barre du haut : position + fermer */}
                <div className="flex items-center justify-between px-4 md:px-8 py-4">
                  <span
                    aria-live="polite"
                    className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-white/55"
                  >
                    <span className="text-accent">{index + 1}</span>
                    &nbsp;/&nbsp;{photos.length}
                  </span>
                  <button
                    ref={boutonFermer}
                    type="button"
                    onClick={fermer}
                    aria-label="Fermer la galerie"
                    className={boutonNav}
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Photo */}
                <div className="relative flex-1 min-h-0">
                  <AnimatePresence initial={false} custom={sens}>
                    <motion.div
                      key={courante.src}
                      custom={sens}
                      variants={glissement}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.5}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -70) aller(1);
                        else if (info.offset.x > 70) aller(-1);
                      }}
                      className="absolute inset-y-0 inset-x-3 md:inset-x-24 touch-pan-y"
                    >
                      <Image
                        src={courante.src}
                        alt={courante.alt}
                        fill
                        sizes="100vw"
                        priority
                        draggable={false}
                        className="object-contain select-none pointer-events-none"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() => aller(-1)}
                    aria-label="Photo précédente"
                    className={cn(
                      boutonNav,
                      "absolute left-6 top-1/2 -translate-y-1/2 hidden md:flex",
                    )}
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() => aller(1)}
                    aria-label="Photo suivante"
                    className={cn(
                      boutonNav,
                      "absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex",
                    )}
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>

                {/* Légende (+ navigation au pouce sur mobile) */}
                <div className="flex items-center justify-center gap-4 px-4 md:px-8 py-5">
                  <button
                    type="button"
                    onClick={() => aller(-1)}
                    aria-label="Photo précédente"
                    className={cn(boutonNav, "md:hidden flex-shrink-0")}
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <p className="flex-1 md:flex-none max-w-[60ch] text-center font-serif italic text-base md:text-lg text-white/75 leading-snug">
                    {courante.alt}
                  </p>
                  <button
                    type="button"
                    onClick={() => aller(1)}
                    aria-label="Photo suivante"
                    className={cn(boutonNav, "md:hidden flex-shrink-0")}
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>

                {/* Photos voisines chargées à l'avance */}
                <div aria-hidden="true" className="hidden">
                  {voisines.map((v) => (
                    <Image
                      key={v.src}
                      src={v.src}
                      alt=""
                      width={v.width}
                      height={v.height}
                      sizes="100vw"
                      loading="eager"
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
