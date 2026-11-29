export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#F7F4F2] text-[#171717] border-b border-[#E8DED4] px-4 py-3 md:px-8 lg:px-16 lg:py-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-2 sm:flex-row">

        <a href="#top" className="text-3xl font-serif text-[#7A5A3A] lg:text-5xl">
          ANZU
        </a>

        <nav aria-label="メイン">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm tracking-wider lg:gap-x-12">
            <li><a href="#about" className="hover:text-[#7A5A3A] hover:underline focus-visible:underline transition-colors duration-300">About</a></li>
            <li><a href="#works" className="hover:text-[#7A5A3A] hover:underline focus-visible:underline transition-colors duration-300">Works</a></li>
            <li><a href="#skills" className="hover:text-[#7A5A3A] hover:underline focus-visible:underline transition-colors duration-300">Skills</a></li>
            <li><a href="#contact" className="hover:text-[#7A5A3A] hover:underline focus-visible:underline transition-colors duration-300">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}