export function Footer() {
  return (
    <footer className="border-t border-brand-line pb-10 pt-[26px] text-[13px] text-brand-muted">
      <div className="mx-auto max-w-[1040px] px-[22px]">
        <p className="mb-2 max-w-[60em]">
          Studio Effort jedynie przekazuje informacje i link do zapisów. Zapisy,
          dane i płatności obsługuje Fizjotanecznie.
        </p>

        <p className="mb-2 max-w-[60em]">
          Administrator danych: Fizjotanecznie &amp; Movementy Sp. z o.o., ul.
          Piotra Michałowskiego 16 lok. Lu1, 31-126 Kraków. Dane (imię, e-mail)
          służą do wysłania kodu rabatowego. Kontakt:
          fizjotanecznie.info@gmail.com
        </p>

        <p className="mb-2 max-w-[60em]">
          <a
            href="https://treningi.fizjotanecznie.pl"
            className="text-brand-pink-light underline-offset-2 hover:underline"
          >
            treningi.fizjotanecznie.pl
          </a>{" "}
          ·{" "}
          <a
            id="regulamin"
            href="https://treningi.fizjotanecznie.pl"
            className="text-brand-pink-light underline-offset-2 hover:underline"
          >
            Regulamin
          </a>{" "}
          ·{" "}
          <a
            id="polityka"
            href="https://treningi.fizjotanecznie.pl"
            className="text-brand-pink-light underline-offset-2 hover:underline"
          >
            Polityka prywatności
          </a>{" "}
          · @fizjotanecznie
        </p>
      </div>
    </footer>
  );
}
