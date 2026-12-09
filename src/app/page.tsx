"use client";

import React from "react";
import { motion } from "framer-motion";
import { HeroSection } from "@/components/ui/hero-section";
import Image from "next/image";
import Link from "next/link";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { VisionCard } from "@/components/ui/vision-card";
import { Heading, Text, SectionTitle } from "@/components/ui/typography";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { ProfileCard } from "@/components/ui/profile-card";
import { Badge } from "@/components/ui/badge";
import { Spotlight } from "@/components/ui/spotlight";
import {
  Sparkles,
  Target,
  Zap,
  Lightbulb,
  Waves,
  ArrowRight,
  ShieldCheck,
  Star,
  Camera,
  Users,
  Calendar,
  Mic,
  Flag,
  Heart,
  Timer,
  MapPin
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SmartAvatar } from "@/components/ui/smart-avatar";
import {
  staggerContainer,
  staggerChild,
  defaultViewport,
  DURATION,
  EASE_PREMIUM
} from "@/lib/animations";
import { StatCard } from "@/components/ui/stat-card";
import { MediaPlaceholder } from "@/components/ui/skeleton";
import { Footer } from "@/components/layout/footer";
import { BioDrawer } from "@/components/ui/bio-drawer";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import { intervenants, equipe, edition2026, temoignages, partenaires, galerie2026, socials } from "@/data/mock";
import { BILLETTERIE_OUVERTE } from "@/lib/billetterie";

export default function LandingPage() {
  const [selectedMember, setSelectedMember] = React.useState<any>(null);
  return (
    <main className="min-h-screen bg-background">
      {/* ═══════════════════════════════════════
          SECTION 1 — HERO MONUMENTAL (Aurora)
          ═══════════════════════════════════════ */}
      <section id="evenement" className="relative">
        <HeroSection
          layout="centered"
          overline={"PREMIÈRE ÉDITION · 30 JUILLET 2026"}
          bgImage="/images/edition-2026/salle-et-scene.jpg"
          title={
            <span className="text-white">
              Oser Rêver{" "}
              <span
                className="italic font-serif bg-clip-text text-transparent inline-block"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #FFD033 0%, #EAB308 40%, #FFE799 70%, #EAB308 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  paddingRight: "0.3em",
                  marginRight: "-0.05em",
                }}
              >
                Grand
              </span>
            </span>
          }
          subtitle="Inspirer la jeunesse gabonaise à croire en son potentiel, adopter une vision ambitieuse et transformer ses rêves en actions concrètes pour le Gabon."
          primaryCta={
            BILLETTERIE_OUVERTE
              ? { label: "Prendre ma place", onClick: () => window.location.href = "/reservation" }
              : undefined
          }
          secondaryCta={{ label: "Revivre l’édition 2026", onClick: () => window.location.href = "#edition-2026" }}
          meta="Prochaine édition · 2027"
          scrollTargetId="impact"
          auroraIntensity="medium"
          className="bg-night-950 text-white"
        />
      </section>

      {/* ═══════════════════════════════════════
          SECTION IMPACT — Stats (respiration)
          ═══════════════════════════════════════ */}
      <section
        id="impact"
        className="relative bg-night-950 dark-section text-white border-t border-white/5 overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        <div className="container-editorial py-16 md:py-24">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8"
          >
            <motion.div variants={staggerChild} className="text-center md:text-left">
              <StatCard
                valeur="21"
                label="ans"
                description="Âge médian. Un potentiel énorme pour le pays."
                className="p-0 items-center md:items-start text-center md:text-left"
              />
            </motion.div>
            <motion.div variants={staggerChild} className="text-center md:text-left">
              <StatCard
                valeur="70"
                label="%"
                description="De la population a moins de 35 ans. Moteur futur."
                className="p-0 items-center md:items-start text-center md:text-left"
              />
            </motion.div>
            <motion.div variants={staggerChild} className="text-center md:text-left">
              <StatCard
                valeur={String(edition2026.inscrits)}
                label="inscrits"
                description={`Pour ${edition2026.attendus} participants attendus à la 1ʳᵉ édition, le ${edition2026.date}.`}
                className="p-0 items-center md:items-start text-center md:text-left"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 2 — PRÉSENTATION (L'ÉVÉNEMENT)
          Editorial Magazine — chapter header + dropcap + pull-quote + framed visual
          ═══════════════════════════════════════ */}
      <section id="evenement" className="section-padding bg-background relative overflow-hidden">
        {/* Halo doré diffus (ambiance) */}
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full bg-accent/[0.06] blur-[140px] pointer-events-none"
        />

        <div className="container-editorial relative">
          {/* Chapter marker — resserré sur 2 lignes typographiques */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 lg:mb-14 flex items-center gap-3"
          >
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              №&nbsp;01
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-accent/50" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
              L'Événement
            </span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-16 xl:gap-x-20 gap-y-14 items-start">
            {/* ─────────── Colonne Texte (cols 1-7) ─────────── */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="lg:col-span-7 space-y-9"
            >
              {/* Title — structure 2 lignes explicite */}
              <motion.div variants={staggerChild} className="space-y-5">
                <Heading
                  level={2}
                  className="font-serif leading-[1.02] tracking-[-0.02em]"
                >
                  <span className="block text-[clamp(2rem,3.8vw,3rem)] text-foreground">
                    C'est quoi
                  </span>
                  <span className="block italic text-[clamp(2.25rem,4.4vw,3.75rem)] text-foreground">
                    Oser Rêver Grand
                    <span className="not-italic text-accent">&nbsp;?</span>
                  </span>
                </Heading>
                <Text className="font-serif italic text-lg md:text-xl text-muted leading-snug">
                  Une impulsion pour une génération d'audacieux.
                </Text>
              </motion.div>

              {/* Séparateur doré plus marqué */}
              <motion.div
                variants={staggerChild}
                aria-hidden="true"
                className="flex items-center gap-2"
              >
                <span className="h-[2px] w-10 bg-accent" />
                <span className="h-px w-20 bg-accent/30" />
              </motion.div>

              {/* Lead paragraph — dropcap compact, leading aligné au x-height */}
              <motion.div variants={staggerChild}>
                <p className="text-body-lg leading-[1.7] text-foreground/85">
                  <span
                    className="float-left font-serif italic text-accent mr-3 select-none"
                    style={{ fontSize: "3rem", lineHeight: "1", marginTop: "0.04em" }}
                    aria-hidden="true"
                  >
                    L
                  </span>
                  <span className="sr-only">L</span>a conférence{" "}
                  <span className="font-semibold italic text-accent font-serif">
                    « Oser Rêver Grand »
                  </span>{" "}
                  vise à inspirer les jeunes gabonais à{" "}
                  <span className="italic font-serif text-accent">croire en leur potentiel</span>,
                  adopter une vision ambitieuse et transformer leurs rêves en{" "}
                  <span className="italic font-serif text-accent">actions concrètes</span>.
                </p>
              </motion.div>

              {/* Pull-quote — gold bar */}
              <motion.blockquote
                variants={staggerChild}
                className="relative pl-6 py-1 clear-both"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1 bottom-1 w-[2px] bg-gradient-to-b from-accent via-accent/60 to-accent/10"
                />
                <Text className="font-serif italic text-xl md:text-[1.625rem] text-foreground leading-[1.35]">
                  La jeunesse est le{" "}
                  <span className="text-accent">moteur essentiel</span>{" "}
                  du développement de notre pays.
                </Text>
              </motion.blockquote>

              {/* Second paragraph */}
              <motion.div variants={staggerChild}>
                <Text variant="body-md" muted className="leading-relaxed max-w-[58ch]">
                  Malgré les défis du monde actuel, cet événement est le point de départ d'une{" "}
                  <span className="italic font-serif text-accent">métamorphose collective</span>.
                </Text>
              </motion.div>

              {/* CTA — seul, ancré visuellement */}
              <motion.div variants={staggerChild} className="pt-2">
                <Button variant="outline" size="lg" magnetEffect className="group">
                  Notre philosophie
                  <Icon
                    icon={ArrowRight}
                    size="sm"
                    className="ml-2 transition-transform duration-medium group-hover:translate-x-1"
                  />
                </Button>
              </motion.div>
            </motion.div>

            {/* ─────────── Colonne Visuel (cols 8-12, sticky) ─────────── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={defaultViewport}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="lg:col-span-5 relative lg:sticky lg:top-28 self-start"
            >
              <Spotlight className="-top-24 -right-16 bg-accent/8" />

              {/* Corner brackets — signature éditoriale */}
              <span
                aria-hidden="true"
                className="absolute -top-3 -left-3 w-12 h-12 border-t border-l border-accent/50 pointer-events-none z-10"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 w-12 h-12 border-b border-r border-accent/50 pointer-events-none z-10"
              />

              {/* Frame visuel */}
              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-gradient-to-br from-cream-50 via-white to-cream-100 shadow-elevation-2 border border-accent/10">
                {/* Label top-left */}
                <div className="absolute top-5 left-5 z-20 flex items-center gap-2 px-3 py-1.5 rounded-pill bg-white/85 backdrop-blur-xs border border-black/5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-soft" />
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-night-950/75">
                    Libreville · 2026
                  </span>
                </div>

                {/* Edition tag top-right */}
                <div className="absolute top-5 right-5 z-20">
                  <span className="font-serif italic text-white/80 text-sm">№ 01</span>
                </div>

                {/* Grille subtile */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-[0.04] pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(var(--color-accent) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                />

                {/* Image manifeste */}
                <div className="absolute inset-0">
                  <Image
                    src="/images/edition-2026/jeunes-attentifs.jpg"
                    alt="De jeunes participants attentifs pendant la conférence du 30 juillet 2026"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    fill
                    className="object-cover transition-transform duration-1000 hover:scale-105"
                    priority
                  />
                  {/* Overlay subtile pour la lisibilité des textes blancs */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute inset-0 bg-black/10" />
                </div>

                {/* Bas du cadre — signature "Oser Rêver Grand" dans le cadre */}
                <div className="absolute bottom-5 left-5 right-5 z-20 flex items-end justify-between">
                  <span className="font-serif italic text-white/90 text-sm">
                    Oser Rêver Grand
                  </span>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-white/70">
                    Édition 2026
                  </span>
                </div>
              </div>

              {/* Caption sous le cadre — meta signature */}
              <div className="mt-6 space-y-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {["Conférence", "1ʳᵉ édition", "Libreville", "2026"].map((tag, i) => (
                    <React.Fragment key={tag}>
                      {i > 0 && (
                        <span aria-hidden="true" className="text-accent/40 text-[10px]">·</span>
                      )}
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-text">
                        {tag}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-4 pt-3 border-t border-accent/15">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-serif italic text-accent text-xl leading-none select-none">
                      §
                    </span>
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-muted truncate">
                      Manifeste visuel
                    </span>
                  </div>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-accent/75 flex-shrink-0">
                    Chap. 01
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 3 — LE CONCEPT (VISION, MISSION, HISTOIRE)
          ═══════════════════════════════════════ */}
      <div id="concept">
        {/* SUB-SECTION 3.1: NOTRE VISION */}
        <section id="vision" className="section-padding bg-night-950 dark-section text-white relative overflow-hidden">
          {/* Abstract Background pattern */}
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent blur-[120px] rounded-full" />
          </div>

          <div className="container-editorial relative z-10 space-y-16">
            <SectionTitle
              align="center"
              overline="NOTRE VISION"
              title="Trois piliers pour bâtir demain"
              subtitle="Notre approche repose sur des fondations solides pour un impact durable."
              className="text-white"
            />

            <BentoGrid>
              {/* Inspiration - Grand bloc */}
              <BentoGridItem
                title="Inspiration et Motivation"
                description="Partager des histoires de réussite pour montrer que tout est possible avec audace et détermination. Encourager chaque jeune à dépasser ses limites."
                header={
                  <div className="relative w-full h-[300px] lg:h-[400px] overflow-hidden rounded-t-xl group">
                    <Image
                      src="/images/edition-2026/echange-sur-scene.jpg"
                      alt="Un intervenant partage son parcours sur scène, face au modérateur"
                      sizes="(min-width: 1280px) 1200px, 100vw"
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night-950/80 via-transparent to-transparent opacity-60" />
                  </div>
                }
                className="col-span-4 lg:col-span-12 h-auto"
                icon={<Zap size={24} />}
              />

              {/* Engagement - Split bloc */}
              <VisionCard
                titre="Engagement & Impact"
                points={[
                  "Acteurs de changement locaux",
                  "Futurs leaders du Gabon",
                  "Réseau de jeunes motivés"
                ]}
                accentColor="gold"
                className="col-span-4 lg:col-span-6 bg-night-900 border-white/5"
              />

              {/* Innovation - Split bloc avec Visuel */}
              <BentoGridItem
                title="Innovation & Entrepreneuriat"
                description="Levier de transformation économique. Proposer des idées nouvelles pour résoudre les problèmes locaux."
                header={
                  <div className="relative w-full h-full min-h-[320px] overflow-hidden rounded-t-xl group">
                    <Image
                      src="/images/edition-2026/prise-de-parole.jpg"
                      alt="Une jeune intervenante prend la parole sur scène"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      fill
                      className="object-cover object-[center_20%] transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night-950/80 via-transparent to-transparent opacity-60" />
                  </div>
                }
                className="col-span-4 lg:col-span-6 bg-night-900 border-white/5"
                icon={<Star size={24} />}
              />
            </BentoGrid>
          </div>
        </section>

        {/* SUB-SECTION 3.2: NOTRE MISSION */}
        <section id="mission" className="section-padding bg-background border-y border-border-subtle">
          <div className="container-editorial space-y-16">
            <SectionTitle
              align="center"
              overline="NOTRE MISSION"
              title="Accompagner la jeunesse gabonaise"
              subtitle="Nous bâtissons des ponts entre le rêve et la réalité concrète."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left items-stretch max-w-5xl mx-auto">
              <div className="p-8 rounded-2xl bg-surface-card border border-border-subtle shadow-sm flex flex-col justify-center">
                <Text variant="body-lg" className="text-night-800 leading-relaxed font-serif italic">
                  "Notre mission est d’inspirer et d’accompagner la jeunesse gabonaise à travers des conférences, des témoignages et des échanges, afin de les aider à développer une vision ambitieuse."
                </Text>
              </div>
              <div className="p-8 rounded-2xl bg-night-950 text-night-200 border border-white/5 shadow-xl flex flex-col justify-between">
                <Text variant="body-sm" className="leading-relaxed opacity-80 font-sans">
                  Nous ambitionnons de devenir un acteur répondant aux besoins réels à travers la mise en place de dispositifs de financement et d’accompagnement sur mesure.
                </Text>
                <div className="pt-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center">
                    <Icon icon={Waves} size="sm" variant="accent" />
                  </div>
                  <Text variant="caption" className="font-semibold uppercase tracking-widest text-accent">Expertise & Financement</Text>
                </div>
              </div>
            </div>

            {/* Grande Image de Mission (Placeholder) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={defaultViewport}
              className="max-w-5xl mx-auto w-full pt-8"
            >
              <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl shadow-elevation-2 group">
                <Image
                  src="/images/edition-2026/salle-pleine.jpg"
                  alt="La salle pleine applaudit pendant l'édition 2026"
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* SUB-SECTION 3.3: NOTRE HISTOIRE */}
        <section id="histoire" className="section-padding bg-cream-50 relative overflow-hidden">
          <div className="container-editorial space-y-16">
            <SectionTitle
              align="center"
              overline="L'ORIGINE"
              title="Une histoire née d’un constat"
              subtitle="Le Gabon regorge de talents qui n’attendent qu’un déclic."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              {/* Colonne Visuel (Skeleton) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={defaultViewport}
                className="order-2 lg:order-1"
              >
                <div className="relative aspect-[4/3] lg:aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white group">
                  <Image
                    src="/images/edition-2026/ouverture.jpg"
                    alt="Ouverture de la première édition : l'écran affiche « Bienvenue à la première édition de la conférence Oser Rêver Grand »"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    fill
                    className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night-950/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Text variant="caption" className="text-white font-semibold tracking-[0.2em] uppercase">L'étincelle de départ</Text>
                  </div>
                </div>
              </motion.div>

              {/* Colonne Texte */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                className="space-y-6 order-1 lg:order-2"
              >
                <Text variant="body-md" muted className="leading-relaxed">
                  "OSER RÊVER GRAND" est né d’un triste constat : la jeunesse gabonaise a du mal à trouver sa place sur le continent africain, malgré un <span className="italic font-serif text-accent">potentiel immense</span> et des idées formidables.
                </Text>
                <Text variant="body-md" muted className="leading-relaxed">
                  Le plus difficile reste souvent de se lancer et de <span className="font-semibold italic font-serif text-accent">croire en soi</span>. Il était essentiel de permettre à cette jeunesse d’écouter des personnalités inspirantes pour envisager un <span className="italic font-serif text-accent">avenir ambitieux</span>.
                </Text>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

      {/* ═══════════════════════════════════════
          SECTION 4 — INTERVENANTS 2026 (GALA DARK)
          ═══════════════════════════════════════ */}
      <section id="intervenants" className="section-padding bg-night-950 dark-section relative overflow-hidden">
        {/* Floating gradient ornaments */}
        <Spotlight className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent/5 scale-150" />
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-accent/5 blur-[80px] rounded-full pointer-events-none" />

        <div className="container-editorial relative z-10 space-y-20">
          <SectionTitle
            align="center"
            overline="LES INTERVENANTS 2026"
            title="Intervenants d'exception"
            subtitle="Les leaders et entrepreneurs qui ont partagé leur parcours avec la jeunesse gabonaise le 30 juillet 2026."
            className="text-white"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto"
          >
            {intervenants.map((intervenant) => (
              <ProfileCard
                key={intervenant.id}
                name={`${intervenant.prenom} ${intervenant.nom}`.toUpperCase()}
                role={intervenant.role.toUpperCase()}
                description={intervenant.description}
                image={intervenant.image}
                linkedinUrl={intervenant.socials?.linkedin}
                className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-2rem)] xl:w-[calc(25%-2rem)] min-w-[280px] glow-border"
              />
            ))}


          </motion.div>
        </div>
      </section>
      {/* ═══════════════════════════════════════
          SECTION 5 — RETOUR SUR L'ÉDITION 2026
          Remplace l'ancien bloc « Programme » (dévoilement à venir).
          ═══════════════════════════════════════ */}
      <section id="edition-2026" className="section-padding bg-background relative overflow-hidden">
        {/* Halo doré diffus (ambiance) */}
        <div
          aria-hidden="true"
          className="absolute -top-40 -left-40 w-[640px] h-[640px] rounded-full bg-accent/[0.05] blur-[140px] pointer-events-none"
        />

        <div className="container-editorial relative z-10 space-y-20">
          <SectionTitle
            align="center"
            overline="30 JUILLET 2026 · LIBREVILLE"
            title="Retour sur la première édition"
            subtitle={`« ${edition2026.theme} »`}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-16 xl:gap-x-20 gap-y-12 items-start">
            {/* ─────────── Récit (cols 1-7) ─────────── */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="lg:col-span-7 space-y-8"
            >
              <motion.div variants={staggerChild} className="flex items-center gap-3">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                  №&nbsp;02
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-accent/50" />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
                  L'Édition 2026
                </span>
              </motion.div>

              <motion.div variants={staggerChild}>
                <p className="text-body-lg leading-[1.7] text-foreground/85">
                  Le {edition2026.date}, la première édition de la conférence{" "}
                  <span className="font-semibold italic text-accent font-serif">
                    « Oser Rêver Grand »
                  </span>{" "}
                  s’est tenue au {edition2026.lieu}, à Oloumi (Libreville). Elle avait pour ambition
                  d’<span className="italic font-serif text-accent">inspirer la jeunesse gabonaise</span>,
                  de valoriser les parcours entrepreneuriaux et de mettre en lumière les opportunités
                  d’investissement ainsi que les besoins réels du marché gabonais.
                </p>
              </motion.div>

              <motion.div variants={staggerChild}>
                <Text variant="body-md" muted className="leading-relaxed max-w-[62ch]">
                  Les intervenants ont partagé leurs parcours, leurs expériences entrepreneuriales et
                  les enseignements tirés de leur réussite. Les participants ont découvert les
                  véritables opportunités d’investissement au Gabon, compris les besoins du marché et
                  reçu des conseils concrets pour concrétiser leurs ambitions entrepreneuriales.
                </Text>
              </motion.div>

              <motion.blockquote variants={staggerChild} className="relative pl-6 py-1">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1 bottom-1 w-[2px] bg-gradient-to-b from-accent via-accent/60 to-accent/10"
                />
                <Text className="font-serif italic text-xl md:text-[1.5rem] text-foreground leading-[1.35]">
                  Un espace d’<span className="text-accent">échange</span>, d’
                  <span className="text-accent">inspiration</span> et de réflexion autour du rôle de
                  la jeunesse dans le développement économique du Gabon.
                </Text>
              </motion.blockquote>
            </motion.div>

            {/* ─────────── Fiche de l'édition (cols 8-12) ─────────── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={defaultViewport}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl bg-night-950 text-white p-8 md:p-10 shadow-elevation-2 border border-accent/15 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute -top-20 -right-20 w-[260px] h-[260px] rounded-full bg-accent/15 blur-[90px] pointer-events-none"
                />
                <div className="relative space-y-8">
                  <div>
                    <div className="flex items-end gap-3">
                      <span className="font-serif text-6xl md:text-7xl text-accent leading-none">
                        {edition2026.inscrits}
                      </span>
                      <span className="pb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70">
                        inscrits
                      </span>
                    </div>
                    <Text variant="body-sm" className="text-white/65 mt-3">
                      Pour {edition2026.attendus} participants attendus : un réel intérêt de la
                      jeunesse gabonaise.
                    </Text>
                  </div>

                  <dl className="space-y-5 pt-6 border-t border-white/10">
                    {[
                      { icon: Calendar, label: "Date", value: edition2026.date },
                      { icon: Timer, label: "Horaires", value: edition2026.horaires },
                      { icon: MapPin, label: "Lieu", value: `${edition2026.lieu}, ${edition2026.quartier}` },
                    ].map((item) => (
                      <div key={item.label} className="flex items-start gap-4">
                        <div className="w-10 h-10 flex-shrink-0 rounded-full border border-accent/30 flex items-center justify-center">
                          <Icon icon={item.icon} size="sm" variant="accent" />
                        </div>
                        <div className="min-w-0">
                          <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-white/50">
                            {item.label}
                          </dt>
                          <dd className="font-serif text-lg text-white leading-snug">{item.value}</dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ─────────── Galerie ─────────── */}
          <div className="space-y-10">
            <div className="flex items-center gap-3">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                №&nbsp;03
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-accent/50" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
                En images
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-accent/25 to-transparent" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
                {galerie2026.length}&nbsp;photos
              </span>
            </div>

            <PhotoGallery photos={galerie2026} label="Photos de l'édition 2026" />
          </div>

          {/* ─────────── Témoignages ─────────── */}
          <div className="space-y-10">
            <div className="flex items-center gap-3">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                №&nbsp;04
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-accent/50" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
                Ils en parlent
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-accent/25 to-transparent" />
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
            >
              {temoignages.map((t) => {
                const estIntervenant = t.qualite.startsWith("Intervenant");
                return (
                  <motion.figure
                    key={t.id}
                    variants={staggerChild}
                    className={cn(
                      "flex flex-col justify-between gap-6 p-7 md:p-8 rounded-2xl border shadow-sm",
                      estIntervenant
                        ? "lg:col-span-3 bg-night-950 border-accent/20 text-white"
                        : "lg:col-span-2 bg-surface-card border-border-subtle"
                    )}
                  >
                    <blockquote>
                      <span
                        aria-hidden="true"
                        className="block font-serif text-5xl leading-none text-accent/70 select-none -mb-2"
                      >
                        “
                      </span>
                      <Text
                        className={cn(
                          "font-serif italic leading-snug",
                          estIntervenant ? "text-xl md:text-2xl text-white" : "text-lg text-foreground"
                        )}
                      >
                        {t.citation}
                      </Text>
                    </blockquote>
                    <figcaption
                      className={cn(
                        "flex items-center gap-3 pt-5 border-t",
                        estIntervenant ? "border-white/10" : "border-accent/15"
                      )}
                    >
                      <SmartAvatar name={t.nom} image={t.image} size="sm" />
                      <div className="min-w-0">
                        <div
                          className={cn(
                            "font-sans text-sm font-semibold",
                            estIntervenant ? "text-white" : "text-foreground"
                          )}
                        >
                          {t.nom}
                        </div>
                        <div
                          className={cn(
                            "font-sans text-[10px] font-semibold uppercase tracking-[0.22em]",
                            estIntervenant ? "text-accent" : "text-accent-text"
                          )}
                        >
                          {t.qualite}
                        </div>
                      </div>
                    </figcaption>
                  </motion.figure>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 6 — L'ÉQUIPE (FONDATIONS HUMAINES)
          ═══════════════════════════════════════ */}
      <section id="equipe" className="section-padding bg-night-950 dark-section relative">
        {/* Background Decorations (Clipped) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <Spotlight className="bottom-0 right-0 bg-accent/5" />
        </div>

        <div className="container-editorial relative z-10 space-y-20">
          <SectionTitle
            align="center"
            overline="CEUX QUI PORTENT LA VISION"
            title="L'Équipe Oser Rêver Grand"
            subtitle="Une équipe passionnée et déterminée à accompagner la jeunesse gabonaise vers de nouveaux sommets."
          />

          {/* Photo de l'équipe le jour de la première édition */}
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.9, ease: EASE_PREMIUM }}
            className="max-w-5xl mx-auto w-full"
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-accent/15 shadow-elevation-2">
              <Image
                src="/images/edition-2026/photo-de-groupe.jpg"
                alt="L'équipe Oser Rêver Grand réunie devant le mur des partenaires, le 30 juillet 2026"
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-5 flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent/40" />
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-white/55">
                L'équipe · 30 juillet 2026
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-accent/40" />
            </figcaption>
          </motion.figure>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 max-w-6xl mx-auto"
          >
            {equipe.map((membre, index) => {
              const align = index % 4 === 0 ? "left" : index % 4 === 3 ? "right" : "center";
              return (
                <ProfileCard
                  key={membre.id}
                  variant="team"
                  name={`${membre.prenom} ${membre.nom}`}
                  role={membre.poste ?? membre.titre}
                  detail={membre.poste ? membre.titre : undefined}
                  image={membre.image}
                  bio={membre.bio}
                  linkedinUrl={membre.socials?.linkedin}
                  bubbleAlign={align}
                  onBioClick={() => setSelectedMember({
                    name: `${membre.prenom} ${membre.nom}`,
                    role: membre.poste ?? membre.titre,
                    detail: membre.poste ? membre.titre : undefined,
                    bio: membre.bio,
                    image: membre.image,
                    linkedinUrl: membre.socials?.linkedin
                  })}
                />
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 7 — PARTENAIRES DE L'ÉDITION 2026
          ═══════════════════════════════════════ */}
      <section id="partenaires" className="section-padding bg-cream-50 relative overflow-hidden">
        <div className="container-editorial space-y-14">
          <SectionTitle
            align="center"
            overline="ÉDITION 2026"
            title="Ils nous ont accompagnés"
            subtitle="Merci aux partenaires qui ont soutenu la première édition d’Oser Rêver Grand."
          />

          <motion.ul
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-5xl mx-auto"
          >
            {partenaires.map((p) => (
              <motion.li
                key={p.id}
                variants={staggerChild}
                className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
              >
                <div
                  className="relative aspect-[4/3] rounded-2xl bg-white border border-border-subtle shadow-sm overflow-hidden transition-all duration-medium ease-premium hover:shadow-elevation-2 hover:-translate-y-0.5"
                  title={p.nom}
                >
                  <Image
                    src={p.logo}
                    alt={p.nom}
                    fill
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 30vw, 45vw"
                    className="object-contain p-4"
                  />
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION FINALE
          Billetterie fermée → « Rendez-vous en 2027 »
          Billetterie ouverte → appel à la réservation
          ═══════════════════════════════════════ */}
      {!BILLETTERIE_OUVERTE && (
      <section id="rendez-vous-2027" className="bg-night-950 py-32 dark-section relative overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="container-editorial relative z-10 text-center space-y-10">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
            Deuxième édition · Libreville · 2027
          </span>
          <Heading
            level={2}
            className="font-serif text-[clamp(2.25rem,4vw+0.5rem,4rem)] leading-[1.1] tracking-[-0.02em] text-white"
          >
            Rendez-vous en <span className="italic text-accent">2027</span>
          </Heading>
          <Text variant="body-lg" className="text-night-300 max-w-xl mx-auto">
            La deuxième édition est en préparation et se tiendra à nouveau à Libreville en 2027.
            Sa date officielle sera communiquée ultérieurement.
          </Text>
          <Text className="font-serif italic text-xl md:text-2xl text-white/85 max-w-2xl mx-auto leading-snug">
            « Oser Rêver Grand, c’est croire que chaque jeune, quel que soit son point de départ,
            peut contribuer à bâtir le Gabon de demain. »
          </Text>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <Button
              variant="primary"
              size="lg"
              magnetEffect
              onClick={() => window.open(socials.instagram, "_blank", "noopener,noreferrer")}
            >
              Suivre l’actualité <Icon icon={ArrowRight} size="sm" className="ml-2" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="text-white hover:text-accent"
              onClick={() => window.location.href = socials.email}
            >
              Nous écrire
            </Button>
          </div>
        </div>
      </section>
      )}

      {BILLETTERIE_OUVERTE && (
      <section className="bg-night-950 py-32 dark-section relative overflow-hidden">
        {/* Spotlight Effect */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="container-editorial relative z-10 text-center space-y-12">
          <Heading level={2} className="text-display-md text-white">
            Prêt à changer de dimension ?
          </Heading>
          <Text variant="body-lg" className="text-night-300 max-w-xl mx-auto">
            Les places sont limitées. Rejoignez l'élite de demain et transformez votre vision en réalité.
          </Text>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <Button
              variant="primary"
              size="lg"
              magnetEffect
              onClick={() => window.location.href = "/reservation"}
            >
              Réserver mon pass <Icon icon={ArrowRight} size="sm" className="ml-2" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="text-white hover:text-accent"
              onClick={() => window.location.href = "#edition-2026"}
            >
              Revivre l’édition 2026
            </Button>
          </div>
        </div>
      </section>
      )}

      <Footer />

      <BioDrawer
        isOpen={!!selectedMember}
        onClose={() => setSelectedMember(null)}
        member={selectedMember}
      />
    </main>
  );
}
