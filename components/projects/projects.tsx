"use client";

import { ArrowRight, ExternalLink, Github, Globe, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";

export type Project = {
  id: string;
  icon?: ComponentType<{ className?: string }>;
  iconImage?: string;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  imageBg?: string;
  liveUrl?: string;
  repoUrl?: string;
};

const PROJECTS: Project[] = [
  {
    id: "seruni",
    iconImage: "/projects/seruni-logo.jpg",
    iconLabel: "Seruni",
    title:
      "A full-stack POS and business management web & Android app built for a food and beverage MSME.",
    description:
      "Streamlines cashier transactions with automatic stock updates, expense tracking, and real-time financial reports synced across devices.",
    meta: "Full-Stack Developer · React, Express, MySQL, Capacitor · 2026",
    imageRatio: 1024 / 527,
    image: "/projects/seruni.png",
    imageAlt: "Seruni business management app login screen",
    repoUrl: "https://github.com/Faurel30/jus-seruni-app",
  },
  {
    id: "training-it",
    iconImage: "/projects/training-it-logo.jpg",
    iconLabel: "Training.IT",
    title:
      "a website to help those of you who want to practice but don't know where to start",
    description:
      "Features structured training programs, user authentication, and a dark-themed interface to guide daily workout progress.",
    meta: "Web Developer · Fitness Platform · 2026",
    imageRatio: 1024 / 528,
    image: "/projects/training-it.jpg",
    imageAlt: "Training.IT fitness platform landing page",
    liveUrl: "https://workoutapp.xo.je/",
    repoUrl: "https://github.com/Faurel30/Training.IT",
  },
  {
    id: "teras",
    iconImage: "/projects/teras-logo.png",
    iconLabel: "Teras",
    title:
      "A website for managing tasks, schedules, and more, designed to help students stay organized.",
    description:
      "Combines task tracking, daily schedules, an academic calendar, and a reflective journal with Word export and dark mode.",
    meta: "Frontend Developer · SvelteKit, Tailwind CSS, Bits UI, TypeScript · 2026",
    imageRatio: 1024 / 526,
    image: "/projects/teras.png",
    imageAlt: "Teras student task and schedule management app login screen",
    liveUrl: "https://teras-task-management.vercel.app/",
    repoUrl: "https://github.com/Faurel30/TERAS-task-management",
  },
  {
    id: "parve",
    iconImage: "/projects/parve-logo.png",
    iconLabel: "PARVE",
    title:
      "Digital valet parking, designed to save users time and not hassle.",
    description:
      "Connects user and valet officer apps with an admin dashboard—featuring live ticket countdowns, QR scanning, time extensions, a digital wallet, and atomic mall slot syncing.",
    meta: "Full-Stack & Mobile Developer · Flutter, Dart, Supabase, PostgreSQL, JS · 2026",
    imageRatio: 1024 / 528,
    image: "/projects/parve.jpg",
    imageAlt: "PARVE digital parking and valet mobile app screen",
    imageFit: "contain",
    imageBg: "#151410",
    repoUrl: "https://github.com/Faurel30/PARVE---PEMROGRAMAN-MOBILE-PROJECT",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const [activeId, setActiveId] = useState<string | null>(null);
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  useEffect(() => {
    if (!activeId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId]);

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="max-w-[33ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
              From small experiments to full-stack applications, a look at the
              projects I&rsquo;m proud to have built.
            </p>
          </FadeIn>
        ) : null}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7 md:auto-rows-fr">
          {items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isOpen={activeId === project.id}
              onToggle={() =>
                setActiveId((prev) => (prev === project.id ? null : project.id))
              }
              onClose={() => setActiveId(null)}
            />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  isOpen,
  onToggle,
  onClose,
}: {
  project: Project;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}): ReactNode {
  const Icon = project.icon;
  const hasLinks = Boolean(project.liveUrl || project.repoUrl);

  return (
    <FadeIn delay={Math.min(index * 0.06, 0.3)} className="h-full">
      <article
        role={hasLinks ? "button" : undefined}
        tabIndex={hasLinks ? 0 : undefined}
        aria-expanded={hasLinks ? isOpen : undefined}
        onClick={hasLinks ? onToggle : undefined}
        onKeyDown={
          hasLinks
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onToggle();
                }
              }
            : undefined
        }
        className="project-card focus-ring flex h-full cursor-pointer flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5"
      >
        <header className="flex items-center gap-2.5 px-1 pt-2">
          <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-background">
            {project.iconImage ? (
              <Image
                src={project.iconImage}
                alt={`${project.iconLabel} logo`}
                width={32}
                height={32}
                className="h-full w-full object-cover"
              />
            ) : Icon ? (
              <Icon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
            ) : null}
          </span>
          <span className="text-sm font-medium tracking-tight text-foreground">
            {project.iconLabel}
          </span>
        </header>

        <div
          className="project-card__image ring-foreground/5 relative w-full overflow-hidden rounded-2xl bg-foreground/5 ring-1"
          style={{
            aspectRatio: project.imageRatio,
            backgroundColor: project.imageBg,
          }}
        >
          {project.imageFit === "contain" ? (
            <div className="project-card__image-inner flex items-center justify-center p-2.5">
              <div className="relative h-full aspect-[645/1024] overflow-hidden rounded-xl shadow-lg ring-1 ring-white/10">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 200px, 40vw"
                  className="object-cover"
                  priority={index < 2}
                />
              </div>
            </div>
          ) : (
            <div className="project-card__image-inner">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                className="object-cover"
                priority={index < 2}
              />
            </div>
          )}

          <AnimatePresence>
            {isOpen && hasLinks ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-black/70 p-4 backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClose();
                  }}
                  aria-label="Close options"
                  className="focus-ring absolute top-2.5 right-2.5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white/90 transition-colors hover:bg-white/25 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>

                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-wrap items-center justify-center gap-2.5"
                >
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="focus-ring inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-neutral-950 shadow-sm transition-transform hover:scale-[1.02] hover:bg-neutral-100"
                    >
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      <span>Visit Website</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 opacity-60"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={
                        project.liveUrl
                          ? "focus-ring inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-medium text-white ring-1 ring-white/25 transition-all hover:scale-[1.02] hover:bg-white/25"
                          : "focus-ring inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-neutral-950 shadow-sm transition-transform hover:scale-[1.02] hover:bg-neutral-100"
                      }
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub Repo</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 opacity-60"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}
                </motion.div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
            {project.title}
          </h3>
          <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <p className="mt-auto px-1 pb-2 text-[12px] tracking-tight text-foreground/50">
          {project.meta}
        </p>
      </article>
    </FadeIn>
  );
}
