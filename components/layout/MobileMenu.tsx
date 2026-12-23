"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const links = [
  { href: "#work", label: "work" },
  { href: "/log", label: "log" },
  { href: "/pitcher", label: "pitcher" },
  { href: "/chat", label: "chat" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/4 transition-colors hover:bg-white/10 md:hidden"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-txt2"
          aria-hidden="true"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-300 flex flex-col items-center justify-center gap-7 bg-[rgba(15,13,11,0.97)] md:hidden">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-mono text-[22px] text-txt2 transition-colors hover:text-txt"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="font-mono text-[22px] text-txt2 transition-colors hover:text-txt"
            >
              × close
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
