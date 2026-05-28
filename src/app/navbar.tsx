"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n/I18nProvider";

const links: { href: string; labelKey: string }[] = [
  { href: "/", labelKey: "nav.inicio" },
  { href: "/projects", labelKey: "nav.proyectos" },
  { href: "/services", labelKey: "nav.servicios" },
  { href: "/about", labelKey: "nav.sobreMi" },
  { href: "/contact", labelKey: "nav.contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { t, locale, toggleLocale } = useI18n();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className={`flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "mt-2 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 px-5 h-14"
              : "mt-5 rounded-none bg-transparent px-0 h-16"
          }`}
          layout
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <Link href="/" className="flex items-center gap-2 group">
            <motion.span
              className="w-2 h-2 bg-[#DEFF9A] rounded-none"
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.4 }}
            />
            <span className="text-base font-bold tracking-tight text-white/90">
              Yazid
              <span className="text-[#DEFF9A] font-mono text-xs ml-0.5">.dev</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} className="relative px-3 py-2">
                  <motion.span
                    className={`text-sm font-medium transition-colors duration-300 ${
                      isActive ? "text-[#DEFF9A]" : "text-zinc-400 hover:text-white"
                    }`}
                    whileHover={{ y: -1 }}
                  >
                    {t(link.labelKey as any)}
                  </motion.span>
                  {isActive && (
                    <motion.span
                      className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-gradient-to-r from-[#DEFF9A]/60 to-transparent"
                      layoutId="nav-indicator"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLocale}
              data-magnetic
              className={`text-[10px] font-bold uppercase tracking-widest border transition-all ${
                scrolled
                  ? "px-2.5 py-1.5 border-white/10 text-zinc-500 hover:text-white hover:border-white/20"
                  : "px-3 py-2 border-white/10 text-zinc-500 hover:text-white hover:border-white/20"
              }`}
            >
              {locale === "es" ? "EN" : "ES"}
            </button>
            <Link
              href="/contact"
              data-magnetic
              className={`text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                scrolled
                  ? "px-4 py-2 bg-[#DEFF9A] text-black hover:bg-white"
                  : "px-7 py-3 bg-[#DEFF9A] text-black hover:bg-white"
              }`}
            >
              {t("nav.trabajemos" as any)}
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}
