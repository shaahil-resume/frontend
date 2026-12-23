import Link from "next/link";
import MobileMenu from "@/components/layout/MobileMenu";

const iconButton =
  "flex size-11 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/4 transition-colors hover:bg-white/10 md:size-[34px] md:border-border md:bg-white/7 md:hover:bg-white/12";

const navLink =
  "rounded-full px-2.5 py-1.5 font-mono text-[13px] text-txt3 transition-colors hover:text-txt";

export default function Navbar() {
  return (
    <div className="sticky top-3 z-50 px-3 pt-3">
      <nav className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-2 rounded-full border border-border bg-white/5 py-1.5 pr-1.5 pl-2 shadow-[0_4px_24px_rgba(0,0,0,0.3)] backdrop-blur-xl md:h-auto md:px-4 md:py-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 md:flex-none md:gap-2">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#6d5bd0] to-[#2d9cdb] font-display text-[15px] font-bold text-white md:size-[30px] md:text-[11px]">
            SA
          </div>
          <div className="flex min-w-0 flex-col md:flex-row md:items-center md:gap-2">
            <p className="truncate font-display text-[15px] leading-tight font-semibold">
              Shaahil Abraham
            </p>
            <p className="mt-1 flex items-center gap-1.5 font-mono text-xs leading-none text-green md:mt-0 md:rounded-full md:bg-green/10 md:px-2.5 md:py-1 md:text-[10px]">
              <span className="relative size-1.5 rounded-full bg-green after:absolute after:-inset-[3px] after:animate-pulse-ring after:rounded-full after:border-[1.5px] after:border-green after:content-[''] motion-reduce:after:hidden" />
              open to roles
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <a href="#work" className={`${navLink} hidden md:block`}>
            work
          </a>
          <Link href="/log" className={`${navLink} hidden md:block`}>
            log
          </Link>
          <Link href="/pitcher" className={`${navLink} hidden md:block`}>
            pitcher
          </Link>
          <button
            type="button"
            className="hidden rounded-full border border-border bg-white/7 px-3.5 py-1.5 font-mono text-[13px] text-white/75 transition-colors hover:bg-white/12 hover:text-txt md:block"
          >
            resume.pdf ↓
          </button>

          <button
            type="button"
            aria-label="Open event log"
            className={iconButton}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="size-5 text-txt2 md:size-3.5"
              aria-hidden="true"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
          <MobileMenu />
        </div>
      </nav>
    </div>
  );
}
