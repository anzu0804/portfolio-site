"use client";

import { useRef, useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Works", href: "#works" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const linkClass = "hover:text-[#7A5A3A] hover:underline focus-visible:underline";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-[#E8DED4] bg-[#F7F4F2] px-5 py-4 text-[#171717] md:px-16 md:py-8"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMenuOpen) {
          setIsMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#top" onClick={() => setIsMenuOpen(false)} className="font-serif text-3xl text-[#7A5A3A] md:text-5xl">
          ANZU
        </a>
        <button
          ref={menuButton}
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="min-h-11 min-w-11 text-3xl text-[#7A5A3A] md:hidden"
        >
          <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
        </button>
        <nav className="hidden md:block" aria-label="メインナビゲーション">
          <ul className="flex gap-8 text-sm tracking-wider lg:gap-12">
            {links.map(({ label, href }) => (
              <li key={href}><a href={href} className={linkClass}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <nav
          id="mobile-navigation"
          hidden={!isMenuOpen}
          aria-label="スマホ用ナビゲーション"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-[#E8DED4] bg-[#F7F4F2] shadow-md md:hidden"
        >
          <ul className="flex flex-col items-center gap-2 py-5">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a href={href} onClick={() => setIsMenuOpen(false)} className={`block px-5 py-3 ${linkClass}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
