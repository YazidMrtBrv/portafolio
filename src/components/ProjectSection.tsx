"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { StaggerChildren } from "./RevealAnimations";
import { useI18n } from "@/lib/i18n/I18nProvider";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
  href: string;
  ideaRepentina?: boolean;
}

export default function ProjectSection({ project, index }: { project: Project; index: number }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, -8]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-8, 0, 8]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.4, 1, 1, 0.4]);
  const borderGlow = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  const isEven = index % 2 === 0;

  return (
    <section
      ref={ref}
      className="relative w-full min-h-screen flex items-center snap-start"
    >
      <motion.div
        className="absolute inset-0"
        style={{ opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]) }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-br"
          style={{
            background: index === 0
              ? "radial-gradient(ellipse at 30% 50%, rgba(222,255,154,0.06) 0%, transparent 60%)"
              : "radial-gradient(ellipse at 70% 50%, rgba(222,255,154,0.04) 0%, transparent 60%)",
          }}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className={`${isEven ? "lg:order-1" : "lg:order-2"}`}>
            <StaggerChildren stagger={0.1} delay={0} margin="-80px" className="space-y-6">
              <motion.div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] font-black tracking-[0.3em] text-[#DEFF9A] uppercase border border-[#DEFF9A]/30 px-3 py-1.5 inline-block">
                  {t("projects.proyectoTemplate").replace("{n}", String(index + 1).padStart(2, "0"))}
                </span>
                {project.ideaRepentina && (
                  <span className="text-[9px] font-bold tracking-[0.2em] text-zinc-600 uppercase border border-zinc-800 px-2.5 py-1.5 inline-block">
                    Idea Repentina
                  </span>
                )}
              </motion.div>
              <motion.h2
                className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95]"
              >
                {project.title}
              </motion.h2>
              <motion.p className="text-lg sm:text-xl text-zinc-400 font-medium leading-relaxed">
                {project.description}
              </motion.p>
              <motion.div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 bg-white/5 text-zinc-400 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
              <motion.a
                href={project.href}
                data-magnetic
                className="btn-acid inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider px-8 py-4"
              >
                <span>{t("projects.verProyecto")}</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </StaggerChildren>
          </div>

          <motion.div
            className={`relative ${isEven ? "lg:order-2" : "lg:order-1"}`}
            style={{ y, rotateX, rotateY, scale, opacity }}
          >
            <motion.div
              className="relative aspect-[4/3] overflow-hidden bg-zinc-900/80 border border-white/5"
            >
              <div className="absolute top-0 left-0 right-0 h-6 bg-zinc-800/80 z-30 flex items-center gap-1.5 px-3">
                <span className="w-2 h-2 rounded-full bg-red-500/60" />
                <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
                <span className="w-2 h-2 rounded-full bg-green-500/60" />
              </div>
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-transparent z-10"
                initial={{ opacity: 1 }}
                whileHover={{ opacity: 0.3 }}
                transition={{ duration: 0.4 }}
              />
            <motion.div
              className="absolute inset-0 top-6 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900"
              style={{
                backgroundImage: `url(${project.image}), linear-gradient(135deg, #1a1a1a, #0a0a0a)`,
                backgroundSize: "cover",
                backgroundPosition: "center top",
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
              <motion.div
                className="absolute inset-0 border border-[#DEFF9A] pointer-events-none z-20"
                style={{ opacity: borderGlow }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-xs text-zinc-300 font-medium">{project.subtitle}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
