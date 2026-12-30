const PLANS = [
  {
    discount: "−40%",
    name: "Miesięczny",
    oldPrice: "69,99 zł",
    newPrice: "41,99",
    unit: "zł / mies.",
    details: "płacisz co miesiąc",
    best: false,
  },
  {
    discount: "−45%",
    name: "Półroczny",
    oldPrice: "359,99 zł",
    newPrice: "197,99",
    unit: "zł",
    details: "za 6 miesięcy, czyli 33 zł / mies.",
    best: false,
  },
  {
    discount: "−55%",
    name: "Roczny",
    oldPrice: "629,99 zł",
    newPrice: "283,50",
    unit: "zł",
    details: "za 12 miesięcy, czyli 23,63 zł / mies.",
    best: true,
  },
] as const;

export function PricingSection() {
  return (
    <section
      id="cennik"
      aria-labelledby="pricing-heading"
      className="mx-auto max-w-[1040px] px-[22px] pb-14 pt-[10px]"
    >
      <h2
        id="pricing-heading"
        className="mb-[26px] font-heading text-[clamp(26px,3.6vw,38px)] font-extrabold tracking-[-0.02em]"
      >
        Twoja cena z kodem
      </h2>

      <div className="grid grid-cols-1 gap-[14px] min-[821px]:grid-cols-3">
        {PLANS.map((plan) => (
          <article
            key={plan.name}
            className={`relative rounded-[14px] border bg-brand-surface px-5 pb-[22px] pt-5 ${
              plan.best
                ? "border-brand-pink shadow-[inset_0_0_0_1px_#E41679]"
                : "border-brand-line"
            }`}
          >
            <span className="mb-3 inline-block rounded-full bg-brand-pink px-[10px] py-1 font-heading text-[13px] font-extrabold text-white">
              {plan.discount}
            </span>
            <h3 className="mb-1.5 font-heading text-[17px] font-bold">
              {plan.name}
            </h3>
            <div className="text-[15px] text-brand-muted line-through">
              {plan.oldPrice}
            </div>
            <div className="mb-0.5 mt-1 font-heading text-[38px] font-extrabold leading-tight tracking-[-0.03em]">
              {plan.newPrice}{" "}
              <small className="text-[16px] font-semibold text-brand-muted">
                {plan.unit}
              </small>
            </div>
            <div className="text-[14px] text-brand-muted">{plan.details}</div>
          </article>
        ))}
      </div>

      <p className="mt-[18px] text-[14px] text-brand-muted">
        Kody działają od 1 stycznia 2027 do 31 sierpnia 2027. Plan miesięczny
        odnawia się ze zniżką do 31 sierpnia 2027.
      </p>
    </section>
  );
}
