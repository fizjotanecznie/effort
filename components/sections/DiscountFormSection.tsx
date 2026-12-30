"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";

const ENDPOINT = "/api/effort";
const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function subscribeToHash(onStoreChange: () => void) {
  window.addEventListener("hashchange", onStoreChange);
  return () => window.removeEventListener("hashchange", onStoreChange);
}

function getDemoHashSnapshot() {
  return window.location.hash === "#demo";
}

function getDemoHashServerSnapshot() {
  return false;
}

export function DiscountFormSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [student, setStudent] = useState(false);
  const [consent, setConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const isDemoMode = useSyncExternalStore(
    subscribeToHash,
    getDemoHashSnapshot,
    getDemoHashServerSnapshot
  );

  const confirmedEmail = submittedEmail ?? (isDemoMode ? "twoj@email.pl" : null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError("Wpisz imię.");
      nameRef.current?.focus();
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError("Sprawdź adres e-mail.");
      emailRef.current?.focus();
      return;
    }

    if (!student) {
      setError("Zaznacz, że jesteś uczniem Studio Effort.");
      return;
    }

    if (!consent) {
      setError("Zaznacz zgodę na regulamin i politykę prywatności.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          student: true,
          marketing,
          source: "effort",
        }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setSubmittedEmail(trimmedEmail);
    } catch {
      setError(
        "Nie udało się wysłać. Spróbuj za chwilę albo napisz: fizjotanecznie.info@gmail.com"
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="kod"
      aria-labelledby="form-heading"
      className="mx-auto max-w-[1040px] px-[22px] pb-[70px] pt-[10px]"
    >
      <div className="grid grid-cols-1 gap-[34px] rounded-[20px] border border-brand-line bg-[linear-gradient(160deg,#2a1a33,#1d1425)] p-6 min-[821px]:grid-cols-[1fr_1.1fr] min-[821px]:p-[34px]">
        <div>
          <h2
            id="form-heading"
            className="mb-3 font-heading text-[clamp(26px,3.6vw,38px)] font-extrabold tracking-[-0.02em]"
          >
            Odbierz kod rabatowy
          </h2>

          <p className="mb-1.5 text-brand-muted">
            Wpisz imię i e-mail. Kod przyjdzie od razu na Twoją skrzynkę.
          </p>

          <ol className="mt-[18px] list-decimal space-y-1.5 pl-5 text-brand-muted">
            <li>Zapisz się tutaj.</li>
            <li>Sprawdź e-mail, w tym spam.</li>
            <li>Od 1 stycznia 2027 wpisz kod przy zakupie na platformie.</li>
          </ol>
        </div>

        <div>
          {confirmedEmail ? (
            <div className="px-[10px] py-[30px] text-center" role="status">
              <h3 className="mb-[10px] font-heading text-[26px] font-bold">
                Gotowe! Kod jest w drodze.
              </h3>
              <p className="mb-1.5 text-brand-muted">
                Wysłaliśmy go na{" "}
                <b className="font-semibold text-brand-text">
                  {confirmedEmail}
                </b>
                . Zajrzyj też do folderu ze spamem.
              </p>
              <p className="text-brand-muted">
                Kody działają od 1 stycznia 2027.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <label
                htmlFor="name"
                className="mb-1.5 block text-[14px] font-semibold"
              >
                Imię
              </label>
              <input
                ref={nameRef}
                type="text"
                id="name"
                name="name"
                autoComplete="given-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mb-4 w-full rounded-[10px] border-[1.5px] border-brand-line bg-brand-input p-[14px] font-sans text-[16px] font-medium text-brand-text focus:border-brand-pink"
              />

              <label
                htmlFor="email"
                className="mb-1.5 block text-[14px] font-semibold"
              >
                Adres e-mail
              </label>
              <input
                ref={emailRef}
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mb-4 w-full rounded-[10px] border-[1.5px] border-brand-line bg-brand-input p-[14px] font-sans text-[16px] font-medium text-brand-text focus:border-brand-pink"
              />

              <label className="mb-3 flex cursor-pointer items-start gap-[10px] text-[13.5px] leading-[1.45] text-brand-muted">
                <input
                  type="checkbox"
                  id="student"
                  required
                  checked={student}
                  onChange={(e) => setStudent(e.target.checked)}
                  className="mt-[3px] h-[18px] w-[18px] flex-none accent-brand-pink"
                />
                <span>Jestem uczniem lub uczennicą Studio Effort.</span>
              </label>

              <label className="mb-3 flex cursor-pointer items-start gap-[10px] text-[13.5px] leading-[1.45] text-brand-muted">
                <input
                  type="checkbox"
                  id="consent"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-[3px] h-[18px] w-[18px] flex-none accent-brand-pink"
                />
                <span>
                  Akceptuję{" "}
                  <a
                    href="#regulamin"
                    className="text-brand-pink-light underline-offset-2 hover:underline"
                  >
                    regulamin
                  </a>{" "}
                  i zapoznałem/-am się z{" "}
                  <a
                    href="#polityka"
                    className="text-brand-pink-light underline-offset-2 hover:underline"
                  >
                    polityką prywatności
                  </a>
                  . Podaję dane, żeby otrzymać kod rabatowy.
                </span>
              </label>

              <label className="mb-3 flex cursor-pointer items-start gap-[10px] text-[13.5px] leading-[1.45] text-brand-muted">
                <input
                  type="checkbox"
                  id="marketing"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-[3px] h-[18px] w-[18px] flex-none accent-brand-pink"
                />
                <span>
                  Chcę dostawać od Fizjotanecznie porady i informacje o
                  nowościach (opcjonalnie, mogę zrezygnować w każdej chwili).
                </span>
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-block w-full cursor-pointer rounded-[10px] border-0 bg-brand-pink px-7 py-[15px] font-heading text-[17px] font-bold text-white transition-colors duration-150 hover:bg-brand-pink-hover disabled:cursor-wait disabled:opacity-60"
              >
                {isSubmitting ? "Wysyłam…" : "Wyślij mi kod"}
              </button>

              <div
                className="mt-3 min-h-[1em] text-[14px] text-brand-error"
                role="alert"
              >
                {error}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
