export default function Footer() {
  return (
    <footer className="bg-[#2B2118] text-white px-4 py-16 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-6 text-center lg:flex-row">
        <a href="#top" className="text-3xl font-serif text-[#D8C4B0]">
          ANZU
        </a>

        <nav aria-label="フッター" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm lg:gap-x-10 text-white/90">
          <a href="#about">About</a>
          <a href="#works">Works</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className="text-sm text-white/80">
          © 2026 ANZU. All rights reserved.
        </p>
      </div>
    </footer>
  );
}