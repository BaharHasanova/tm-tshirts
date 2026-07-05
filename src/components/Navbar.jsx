import { useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "About", href: "#story" },
  { label: "Contact", href: "#footer" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/50 bg-white/74 px-4 py-3 shadow-soft backdrop-blur-2xl">
        <a href="#home" className="group flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sm font-black text-white shadow-lg">
            CF
          </span>
          <span className="hidden text-sm font-black uppercase tracking-[0.22em] text-ink sm:block">
            Culture Future
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full bg-ink/5 p-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-5 py-2 text-sm font-bold text-ink/70 transition hover:bg-white hover:text-ink hover:shadow-sm"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#collections"
          className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-carpet md:inline-flex"
        >
          New Drop
        </a>

        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white transition hover:bg-carpet lg:hidden"
        >
          <span className="relative h-4 w-5">
            <span className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${isOpen ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition ${isOpen ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition ${isOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>

      {isOpen && (
        <div className="mx-auto mt-3 max-w-7xl rounded-[28px] border border-white/60 bg-white/90 p-3 shadow-soft backdrop-blur-2xl lg:hidden">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-2xl px-4 py-3 text-base font-bold text-ink/75 transition hover:bg-ink hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
