"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { getTelegramLink, TG_MESSAGES } from "@/lib/contacts";

const NAV_ITEMS = [
  { label: "Почему дорожает лид", href: "#why" },
  { label: "Калькулятор", href: "#calculator" },
  { label: "Примеры", href: "#approach" },
  { label: "Что входит", href: "#process" },
  { label: "Условия и цены", href: "#pricing" },
  { label: "Вопросы", href: "#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] bg-black/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Clean Brand Wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-1 text-xl font-bold tracking-[-0.03em] text-white"
        >
          <span>ADLVR</span>
          <span className="inline-block h-2 w-2 rounded-full bg-[#C8FF00]" />
        </a>

        {/* Calm Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Навигация">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Single Calm CTA */}
        <div className="hidden shrink-0 sm:block">
          <a
            href={getTelegramLink(TG_MESSAGES.freeAudit)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/20 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#C8FF00]/60 hover:text-[#C8FF00]"
          >
            Бесплатный разбор
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-zinc-950 text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-white/10 bg-black px-5 pt-4 pb-6 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-white/10 pt-4">
            <a
              href={getTelegramLink(TG_MESSAGES.freeAudit)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lime flex w-full items-center justify-center rounded-full px-5 py-3.5 text-sm"
            >
              Бесплатный разбор в Telegram
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
