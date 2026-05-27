import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#050505]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link
            href="/"
            className="text-sm font-bold tracking-tight flex items-center gap-2"
          >
            <span className="w-2 h-2 bg-gold rounded-none rotate-45" />
            <span className="text-white/60">Portafolio</span>
            <span className="text-gold font-mono text-[10px]">.dev</span>
          </Link>

          <div className="flex items-center gap-6 text-xs text-zinc-600">
            <Link href="/projects" className="hover:text-zinc-300 transition-colors">
              Proyectos
            </Link>
            <Link href="/services" className="hover:text-zinc-300 transition-colors">
              Servicios
            </Link>
            <Link href="/about" className="hover:text-zinc-300 transition-colors">
              Sobre mí
            </Link>
            <Link href="/contact" className="hover:text-zinc-300 transition-colors">
              Contacto
            </Link>
          </div>
        </div>

        <div className="relative my-8">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>

        <p className="text-[11px] text-zinc-600 text-center">
          &copy; {new Date().getFullYear()} — Desarrollador Web Freelance
        </p>
      </div>
    </footer>
  );
}
