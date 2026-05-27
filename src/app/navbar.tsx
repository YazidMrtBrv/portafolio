"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/projects", label: "Proyectos" },
  { href: "/services", label: "Servicios" },
  { href: "/about", label: "Sobre mí" },
  { href: "/contact", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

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
      <div className="max-w-6xl mx-auto">
        <motion.div
          className={`flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "mt-2 rounded-2xl glass shadow-2xl shadow-black/30 px-5 h-14"
              : "mt-5 rounded-none bg-transparent px-0 h-16"
          }`}
          layout
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <Link href="/" className="flex items-center gap-2 group">
            <motion.span
              className="w-2 h-2 bg-gold rounded-none"
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.4 }}
            />
            <span className="text-base font-bold tracking-tight text-white/90">
              Portafolio
              <span className="text-gold font-mono text-xs ml-0.5">.dev</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} className="relative px-3 py-2">
                  <motion.span
                    className={`text-sm font-medium transition-colors duration-300 ${
                      isActive ? "text-gold" : "text-zinc-400 hover:text-white"
                    }`}
                    whileHover={{ y: -1 }}
                  >
                    {link.label}
                  </motion.span>
                  {isActive && (
                    <motion.span
                      className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-gradient-to-r from-gold/60 to-transparent"
                      layoutId="nav-indicator"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <Link href="/contact" className="btn-apple text-[10px] px-5 py-2.5">
            Trabajemos
          </Link>
        </motion.div>
      </div>
    </motion.header>
  );
}
