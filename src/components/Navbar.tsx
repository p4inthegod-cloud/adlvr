"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { getTelegramLink, TG_MESSAGES } from "@/lib/contacts";

const NAV_ITEMS = [
  { label: "Позиция", href: "#position" },
  { label: "Матрица 3×3", href: "#matrix" },
  { label: "Что входит", href: "#system" },
  { label: "Калькулятор", href: "#calculator" },
  { label: "Стек и цена", href: "#offer" },
  { label: "Гарантия", href: "#guarantee" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand + Capacity Pill */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-1.5 whitespace-nowrap text-lg font-extrabold tracking-tight text-white"
          >
            <span className="tracking-[-0.04em]">ADLVR</span>
            <span className="text-[#C8FF00] transition-transform duration-200 group-hover:translate-x-0.5">
              /
            </span>
            <span className="hidden border-l border-white/15 pl-2.5 font-mono-tech text-[10px] font-medium tracking-[0.14em] text-zinc-400 uppercase 2xl:inline-block">
              Ad Leverage Lab
            </span>
          </a>

          <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#C8FF00]/25 bg-[#C8FF00]/[0.07] px-2.5 py-1 xl:flex">
            <span className="dot-pulse-lime h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8FF00]" />
            <span className="font-mono-tech text-[10.5px] font-semibold tracking-wide text-[#C8FF00]">
              2 / 4 СЛОТА
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden shrink-0 items-center gap-3 sm:flex">
          <a
            href={getTelegramLink(TG_MESSAGES.freeAudit)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-all hover:border-[#C8FF00]/60 hover:bg-[#C8FF00]/10 hover:text-[#C8FF00]"
          >
            <span>Разбор за 24ч</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-zinc-950 text-white sm:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-white/10 bg-black px-4 pt-4 pb-6 sm:hidden">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C8FF00]/30 bg-[#C8FF00]/10 px-3 py-1">
            <span className="dot-pulse-lime h-2 w-2 rounded-full bg-[#C8FF00]" />
            <span className="font-mono-tech text-[11px] font-medium text-[#C8FF00]">
              СВОБОДНО 2 ИЗ 4 СЛОТОВ В РАБОТУ
            </span>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2.5 text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-[#C8FF00]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <a
              href="#offer"
              onClick={() => setMobileOpen(false)}
              className="btn-lime inline-flex items-center justify-center rounded-full px-5 py-3 text-sm"
            >
              Забронировать слот (15 мин бриф)
            </a>
            <a
              href={getTelegramLink(TG_MESSAGES.freeAudit)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 py-3 text-sm font-medium text-white"
            >
              <span>Бесплатный разбор за 24ч в Telegram</span>
              <ArrowUpRight className="h-4 w-4 text-[#C8FF00]" />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
