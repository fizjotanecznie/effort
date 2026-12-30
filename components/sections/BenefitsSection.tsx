const BENEFITS = [
  {
    number: "01",
    title: "Treningi od fizjoterapeutki",
    description: "Programy układa fizjoterapeutka, która sama tańczy.",
  },
  {
    number: "02",
    title: "10 celów treningowych",
    description:
      "Od mobilności i szpagatów po skoki, piruety i silne centrum.",
  },
  {
    number: "03",
    title: "15–90 minut, w domu",
    description: "Większość treningów bez sprzętu, na 2×2 m.",
  },
  {
    number: "04",
    title: "Technika bez zgadywania",
    description:
      "Wideo do każdego ruchu i krótkie wykłady o tym, jak działa ciało.",
  },
  {
    number: "05",
    title: "Nowe materiały co tydzień",
    description:
      "Od lutego dochodzą plany treningowe i punkty za regularność.",
  },
  {
    number: "06",
    title: "Bez zobowiązań",
    description: "Anulujesz w dowolnym momencie, bez opłat.",
  },
] as const;

export function BenefitsSection() {
  return (
    <section
      id="korzysci"
      aria-labelledby="benefits-heading"
      className="mx-auto max-w-[1040px] px-[22px] pb-[50px] pt-[30px]"
    >
      <h2
        id="benefits-heading"
        className="mb-[26px] font-heading text-[clamp(26px,3.6vw,38px)] font-extrabold tracking-[-0.02em]"
      >
        Co dostajesz
      </h2>

      <div className="grid grid-cols-1 gap-[14px] min-[521px]:grid-cols-2 min-[821px]:grid-cols-3">
        {BENEFITS.map((benefit) => (
          <article
            key={benefit.number}
            className="rounded-[14px] border border-brand-line bg-brand-surface px-5 pb-[22px] pt-5"
          >
            <span className="mb-[10px] block font-heading text-[14px] font-extrabold text-brand-pink-light">
              {benefit.number}
            </span>
            <h3 className="mb-1.5 font-heading text-[17px] font-bold">
              {benefit.title}
            </h3>
            <p className="m-0 text-[15px] text-brand-muted">
              {benefit.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
