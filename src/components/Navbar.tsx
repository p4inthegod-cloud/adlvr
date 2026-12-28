"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { getTelegramLink, TG_MESSAGES } from "@/lib/contacts";

const NAV_ITEMS = [
  { label: "Примеры", href: "#work" },
  { label: "Как чиним связки", href: "#editor" },
  { label: "Месяц работы", href: "#month" },
  { label: "Калькулятор", href: "#calculator" },
  { label: "Условия", href: "#pricing" },
  { label: "Вопросы", href: "#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#E5E5EA] bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          {/* Stuckon-inspired Peel-Corner Sticker Icon + Brand Name */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 text-[19px] font-semibold tracking-[-0.03em] text-[#1D1D1F]"
          >
            <span className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-[7px] bg-[#1D1D1F]">
              <span className="h-2 w-2 rounded-full bg-[#C8FF00]" />
              <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-tl-[5px] bg-[#C8FF00]" />
            </span>
            <span>ADLVR</span>
          </a>

          {/* Center Nav */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Навигация">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[14px] font-normal text-[#636368] transition-colors hover:text-[#1D1D1F]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Dark Pill CTA */}
          <div className="hidden shrink-0 sm:block">
            <a
              href={getTelegramLink(TG_MESSAGES.freeAudit)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark-pill inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-2.5 text-[14px]"
            >
              Начать с разбора
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5EA] bg-[#F5F5F7] text-[#1D1D1F] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen ? (
          <div className="border-t border-[#E5E5EA] bg-white px-5 pt-3 pb-6 lg:hidden">
            <nav className="flex flex-col divide-y divide-[#E5E5EA]/70">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-[16px] font-medium text-[#1D1D1F]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 pt-2">
              <a
                href={getTelegramLink(TG_MESSAGES.freeAudit)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark-pill flex w-full items-center justify-center rounded-full px-5 py-3.5 text-[15px]"
              >
                Бесплатный разбор за 24ч
              </a>
            </div>
          </div>
        ) : null}
      </header>

      {/* Stuckon-inspired 3-Segment Sub-Bar for instant effortless qualification & trust */}
      <div className="border-b border-[#E5E5EA] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-2.5 text-[13px] text-[#636368] sm:px-8">
          <div className="flex items-center gap-2">
            <span className="status-dot-live inline-block h-2 w-2 rounded-full" />
            <span>
              <strong className="font-semibold text-[#1D1D1F]">Свободно 2 из 4 мест</strong> · старт
              матрицы за 48ч
            </span>
          </div>

          <span className="hidden h-3.5 w-px bg-[#E5E5EA] sm:inline-block" />

          <div className="num-clean">
            <strong className="font-semibold text-[#1D1D1F]">27–36 связок</strong> выпускаем за
            месяц без ваших ТЗ
          </div>

          <span className="hidden h-3.5 w-px bg-[#E5E5EA] md:inline-block" />

          <div className="hidden md:block">
            Для бюджетов <strong className="font-semibold text-[#1D1D1F]">от 300 000 ₽/мес</strong>{" "}
            · Meta, Telegram, РСЯ
          </div>
        </div>
      </div>
    </>
  );
}
