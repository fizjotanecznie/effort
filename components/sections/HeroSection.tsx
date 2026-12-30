import { PlatformShowcase } from "@/components/sections/PlatformShowcase";

const STATS = [
  { value: "50+", label: "treningów" },
  { value: "9", label: "wykładów edukacyjnych" },
  { value: "co tydzień", label: "nowe materiały" },
] as const;

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto grid max-w-[1040px] grid-cols-1 items-center gap-10 px-[22px] pb-10 pt-8 min-[821px]:grid-cols-[1.05fr_1fr] min-[821px]:pt-10"
    >
      <div>
        <span className="mb-5 inline-block rounded-full border-[1.5px] border-brand-pink px-[14px] py-[7px] font-heading text-[13px] font-bold uppercase tracking-[0.08em] text-brand-pink-light">
          Dla uczniów Studio Effort · nawet −55%
        </span>

        <h1
          id="hero-heading"
          className="font-heading text-[clamp(42px,6.4vw,74px)] font-black leading-[1.08] tracking-[-0.035em]"
        >
          Trenuj w domu.
          <br />
          <i className="font-serif text-[1.08em] font-normal italic tracking-[-0.01em] text-brand-pink-light">
            Tańcz
          </i>{" "}
          jeszcze lepiej.
        </h1>

        <p className="mb-7 mt-[22px] max-w-[30em] text-[18px] text-brand-muted">
          Platforma treningowa stworzona przez{" "}
          <b className="font-semibold text-brand-text">
            fizjoterapeutkę i tancerkę
          </b>
          . Trening krok po kroku, z wyjaśnieniem, dlaczego ćwiczysz tak, a nie
          inaczej.
        </p>

        <a
          href="#kod"
          className="inline-block rounded-[10px] bg-brand-pink px-7 py-[15px] font-heading text-[16px] font-bold text-white no-underline transition-colors duration-150 hover:bg-brand-pink-hover"
        >
          Odbierz kod rabatowy
        </a>

        <div className="mt-[30px] flex flex-wrap gap-[30px]">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-[14px] text-brand-muted">
              <b className="block font-heading text-[30px] font-extrabold leading-tight text-brand-text">
                {stat.value}
              </b>
              {stat.label}
            </div>
          ))}
        </div>
      </div>

      <PlatformShowcase />
    </section>
  );
}
