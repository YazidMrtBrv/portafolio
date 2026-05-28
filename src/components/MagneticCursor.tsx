"use client";

import { useEffect, useRef, useCallback } from "react";

export default function MagneticCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const animate = useCallback(() => {
    const cur = cursorRef.current;
    if (!cur) return;
    pos.current.x = lerp(pos.current.x, target.current.x, 0.12);
    pos.current.y = lerp(pos.current.y, target.current.y, 0.12);
    cur.style.left = `${pos.current.x}px`;
    cur.style.top = `${pos.current.y}px`;
    raf.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };

    const els = document.querySelectorAll<HTMLElement>("[data-magnetic]");

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-magnetic]") as HTMLElement | null;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (dist < 60) {
        const pull = 0.35;
        target.current.x = lerp(e.clientX, cx, pull);
        target.current.y = lerp(e.clientY, cy, pull);
      }
    };

    const onLeave = () => {
      target.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    };

    window.addEventListener("mousemove", onMove);
    els.forEach((el) => {
      el.addEventListener("mouseenter", onOver);
      el.addEventListener("mouseleave", onLeave);
    });

    cursor.style.opacity = "1";
    raf.current = requestAnimationFrame(animate);

    const observer = new MutationObserver(() => {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        el.addEventListener("mouseenter", onOver);
        el.addEventListener("mouseleave", onLeave);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("mousemove", onMove);
      els.forEach((el) => {
        el.removeEventListener("mouseenter", onOver);
        el.removeEventListener("mouseleave", onLeave);
      });
      observer.disconnect();
    };
  }, [animate]);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference will-change-transform"
      style={{
        width: 20,
        height: 20,
        borderRadius: "50%",
        background: "#DEFF9A",
        transform: "translate(-50%, -50%)",
        opacity: 0,
        transition: "width 0.3s, height 0.3s",
      }}
    />
  );
}
