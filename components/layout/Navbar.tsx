export function Navbar() {
  return (
    <div className="mx-auto w-full max-w-[1040px] px-[22px]">
      <header className="flex items-center justify-between gap-3 border-b border-brand-line py-4 sm:py-5">
        <a
          href="#top"
          className="font-heading text-[24px] font-medium leading-none tracking-[-0.02em] text-brand-pink no-underline sm:text-[30px]"
        >
          fizjotanecznie
        </a>

        <span className="hidden text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-muted min-[561px]:inline">
          × Studio Effort
        </span>

        <a
          href="#kod"
          className="inline-block whitespace-nowrap rounded-[10px] bg-brand-pink px-4 py-2.5 font-heading text-[13px] font-bold text-white no-underline transition-colors duration-150 hover:bg-brand-pink-hover sm:px-5 sm:py-[11px] sm:text-[14px]"
        >
          Odbierz kod
        </a>
      </header>
    </div>
  );
}
