"use client";

import Image from "next/image";
import { useState } from "react";

interface WorkoutItem {
  id: string;
  title: string;
  category: string;
  meta: string;
  image: string;
  alt: string;
}

const TOP_ROW: WorkoutItem[] = [
  {
    id: "szpagat-poprzeczny",
    title: "Szpagat poprzeczny",
    category: "Mobilność i szpagaty",
    meta: "Poziom 1 · 25 min · Bez sprzętu",
    image: "/images/platform/szpagat-poprzeczny.png",
    alt: "Karta treningu Szpagat poprzeczny na platformie Fizjotanecznie",
  },
  {
    id: "wysoka-noga-w-bok",
    title: "Wysoka noga w bok",
    category: "Wysokie nogi",
    meta: "Siła i mobilność · 20 min",
    image: "/images/platform/wysoka-noga-w-bok.png",
    alt: "Karta treningu Wysoka noga w bok na platformie Fizjotanecznie",
  },
];

const BOTTOM_ROW: WorkoutItem[] = [
  {
    id: "wyzszy-skok",
    title: "Wyższy skok",
    category: "Skoki i dynamika",
    meta: "Poziom 3 · Sprężystość i odbicie",
    image: "/images/platform/wyzszy-skok.png",
    alt: "Karta treningu Wyższy skok Poziom 3 na platformie Fizjotanecznie",
  },
  {
    id: "fakty-i-mity",
    title: "Fakty i mity o rozciąganiu",
    category: "Wiedza · #krótkiewykłady",
    meta: "Wykład edukacyjny · Fizjoterapia",
    image: "/images/platform/fakty-i-mity.png",
    alt: "Karta wykładu Fakty i mity o rozciąganiu na platformie Fizjotanecznie",
  },
];

const FEATURED_PLAYER: WorkoutItem = {
  id: "stabilna-kostka",
  title: "Stabilna kostka w obrotach",
  category: "Stopy i staw skokowy",
  meta: "20 min · Bez sprzętu · Krok po kroku",
  image: "/images/platform/stabilna-kostka.png",
  alt: "Podgląd treningu Stabilna kostka w obrotach w odtwarzaczu mobilnym",
};

export function PlatformShowcase() {
  const [activeWorkout, setActiveWorkout] =
    useState<WorkoutItem>(FEATURED_PLAYER);

  return (
    <div
      className="relative py-2"
      aria-label="Podgląd platformy treningowej Fizjotanecznie"
    >
      {/* Soft ambient aurora glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(ellipse_at_55%_45%,rgba(228,22,121,0.28),rgba(130,52,168,0.14)_45%,transparent_72%)] blur-3xl"
      />

      {/* Subtle curved dance-ribbon accent echoing Fizjotanecznie visual identity */}
      <svg
        aria-hidden="true"
        viewBox="0 0 520 420"
        fill="none"
        className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)] opacity-55"
      >
        <path
          d="M-10 310 C 110 210, 260 360, 530 130"
          stroke="url(#ribbon-gradient)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="ribbon-gradient"
            x1="0"
            y1="310"
            x2="520"
            y2="130"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#E41679" stopOpacity="0" />
            <stop offset="45%" stopColor="#ff4fa0" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#E41679" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Soft translucent VOD library canvas */}
      <div className="relative origin-center rounded-[28px] border border-white/[0.08] bg-gradient-to-br from-[#23172d]/85 via-[#181020]/90 to-[#140d1b]/90 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.45),0_12px_40px_rgba(228,22,121,0.14)] backdrop-blur-xl transition-transform duration-500 ease-out sm:-rotate-[1deg] sm:p-5 sm:hover:rotate-0">
        {/* Minimal airy header */}
        <div className="mb-3.5 flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-brand-pink-light shadow-[0_0_10px_#ff4fa0]"
              aria-hidden="true"
            />
            <span className="font-heading text-[12px] font-semibold tracking-[-0.01em] text-brand-text/90">
              Biblioteka treningów
            </span>
          </div>
          <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[10.5px] font-medium text-brand-muted">
            50+ materiałów VOD
          </span>
        </div>

        {/* Row 1 — airy staggered pair */}
        <div className="grid grid-cols-2 gap-3 sm:pr-4">
          {TOP_ROW.map((item) => {
            const isSelected = activeWorkout.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveWorkout(item)}
                aria-label={`Podgląd treningu: ${item.title}`}
                className={`group relative overflow-hidden rounded-2xl border text-left shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out hover:-translate-y-0.5 ${
                  isSelected
                    ? "border-brand-pink/75 ring-1 ring-brand-pink/50"
                    : "border-white/[0.09] hover:border-brand-pink/50"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={260}
                  height={160}
                  priority
                  className="block aspect-[13/8] h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </button>
            );
          })}
        </div>

        {/* Row 2 — gently shifted right for organic rhythm */}
        <div className="mt-3 grid grid-cols-2 gap-3 sm:pl-4">
          {BOTTOM_ROW.map((item) => {
            const isSelected = activeWorkout.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveWorkout(item)}
                aria-label={`Podgląd treningu: ${item.title}`}
                className={`group relative overflow-hidden rounded-2xl border text-left shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out hover:-translate-y-0.5 ${
                  isSelected
                    ? "border-brand-pink/75 ring-1 ring-brand-pink/50"
                    : "border-white/[0.09] hover:border-brand-pink/50"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={260}
                  height={160}
                  className="block aspect-[13/8] h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom floating layer: soft pill + tilted glass player */}
      <div className="relative z-10 -mt-9 flex items-end justify-between gap-3 px-2 sm:-mt-12 sm:px-3">
        <div className="pointer-events-none hidden items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.1] bg-[#22172c]/95 px-3.5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.4)] sm:inline-flex">
          <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-pink/20 font-heading text-[11px] font-extrabold text-brand-pink-light">
            10
          </span>
          <span className="text-[11.5px] font-medium text-brand-text/90">
            celów · telefon i PC
          </span>
        </div>

        <div className="ml-auto w-[216px] rounded-[22px] border border-white/[0.14] bg-[#20152b]/[0.97] p-2.5 shadow-[0_24px_55px_rgba(0,0,0,0.58),0_0_32px_rgba(228,22,121,0.18)] transition-transform duration-500 ease-out sm:w-[232px] sm:rotate-[1.5deg] sm:hover:rotate-0">
          <div className="relative overflow-hidden rounded-[15px]">
            <Image
              src={activeWorkout.image}
              alt={activeWorkout.alt}
              width={260}
              height={160}
              priority
              className="block aspect-[13/8] h-auto w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/35 via-black/10 to-transparent">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-pink/95 text-white shadow-[0_0_24px_rgba(228,22,121,0.75)] ring-4 ring-brand-pink/25">
                <svg
                  className="ml-0.5 h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M8 5.14v14l11-7-11-7z" />
                </svg>
              </span>
            </div>
          </div>

          <div className="mt-2 px-1">
            <div className="truncate font-heading text-[12px] font-bold text-brand-text">
              {activeWorkout.title}
            </div>
            <div className="mt-0.5 truncate text-[10.5px] text-brand-muted">
              {activeWorkout.meta}
            </div>
            <div
              className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10"
              aria-hidden="true"
            >
              <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-brand-pink to-brand-pink-light" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
