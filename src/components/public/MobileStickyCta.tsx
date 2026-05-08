"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function MobileStickyCta() {
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const nextVisible = window.scrollY > 560;

        if (nextVisible !== visibleRef.current) {
          visibleRef.current = nextVisible;
          setVisible(nextVisible);
        }
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Link
      href="/contact"
      className={`fixed inset-x-4 bottom-4 z-40 inline-flex items-center justify-center rounded-full bg-yellow-400 px-5 py-4 text-sm font-black text-slate-950 shadow-[0_18px_55px_rgba(15,23,42,0.25)] transition duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"
      }`}
    >
      Book a Lesson
    </Link>
  );
}
