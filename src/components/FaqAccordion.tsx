"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { getTelegramLink } from "@/lib/contacts";

const FAQS = [
  {
    q: "У нас уже есть таргетолог и дизайнер. Зачем нам вы?",
    a: "Таргетолог отвечает за настройки кабинета, а дизайнер ждёт готовое ТЗ. Между ними пусто: некому искать причины падения CTR, вытаскивать новые болевые углы и связывать рекламу с первым экраном посадки. Мы закрываем этот узел и выдаём байеру готовые связки с планом теста.",
  },
  {
    q: "Как вы запускаете первую матрицу за 48 часов без наших ТЗ?",
    a: "Проводим один 15-минутный созвон, сами изучаем историю вашего рекламного кабинета, продукт, отзывы клиентов и посадочную страницу. Всю аналитику, заголовки и продакшн собираем на своей стороне.",
  },
  {
    q: "Что входит в 27–36 связок за месяц — статика или видео тоже?",
    a: "И статика с прямым оффером, и нативные форматы против баннерной слепоты, и короткие динамичные видео-хуки с вариациями первых 2 секунд — подбираем то, что реально даёт дешёвый лид в вашем источнике.",
  },
  {
    q: "Как проходит оплата (в том числе 50 / 50)?",
    a: "В первый месяц можно зайти двумя этапами по 75 000 ₽ (вторая часть — на 14-й день, когда вы уже увидели связки и первые цифры в кабинете). Оплата по официальной ссылке за 2 минуты картами РФ, СБП или зарубежными картами.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [typingIdx, setTypingIdx] = useState<number | null>(null);
  const [customQuestion, setCustomQuestion] = useState("");

  useEffect(() => {
    if (typingIdx === null) return;
    const timer = setTimeout(() => setTypingIdx(null), 280);
    return () => clearTimeout(timer);
  }, [typingIdx]);

  const handleToggle = (idx: number) => {
    if (openIndex === idx) {
      setOpenIndex(null);
      setTypingIdx(null);
    } else {
      setOpenIndex(idx);
      setTypingIdx(idx);
    }
  };

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = customQuestion.trim();
    const msg = q
      ? `Привет! Вопрос с сайта ADLVR: ${q}`
      : "Привет! Хочу обсудить сопровождение трафика в ADLVR.";
    window.open(getTelegramLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-8">
      {/* Компактное поле прямого вопроса в Telegram */}
      <div className="tactile-shadow rounded-[22px] border border-black/5 bg-[#EFEAFE] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-[18px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
              Спросите про вашу нишу напрямую
            </div>
            <p className="text-[13.5px] text-[#5B5478]">
              Напишите источник трафика или задачу — сразу откроется диалог в Telegram.
            </p>
          </div>
        </div>

        <form onSubmit={handleAskSubmit} className="mt-3.5">
          <div className="flex items-center gap-2 rounded-[14px] bg-[#E3DBF9] p-1.5 pl-4">
            <input
              type="text"
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
              placeholder="Например: онлайн-школа, бюджет 800к в РСЯ — с чего начнём?"
              className="w-full bg-transparent text-[14.5px] text-[#1D1D1F] placeholder-[#6D5BA3] outline-none"
            />
            <button
              type="submit"
              aria-label="Отправить в Telegram"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#1D1D1F] text-[#C8FF00] transition-transform hover:scale-105"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Короткий FAQ из 4 пунктов */}
      <div className="divide-y divide-[#E5E5EA] border-y border-[#E5E5EA]">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const isTyping = typingIdx === idx;

          return (
            <div key={item.q} className="py-4 sm:py-5">
              <button
                type="button"
                onClick={() => handleToggle(idx)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-baseline justify-between gap-6 text-left"
              >
                <span className="text-[17px] font-medium text-[#1D1D1F]">{item.q}</span>
                <span className="shrink-0 text-[13.5px] font-medium text-[#3F6212] underline decoration-[#3F6212]/35 underline-offset-4">
                  {isOpen ? "Свернуть" : "Ответ"}
                </span>
              </button>

              {isOpen ? (
                <div className="mt-2.5 max-w-3xl">
                  {isTyping ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F2F5] px-2.5 py-1.5">
                      <span className="typing-dot-1 h-1.5 w-1.5 rounded-full bg-[#636368]" />
                      <span className="typing-dot-2 h-1.5 w-1.5 rounded-full bg-[#636368]" />
                      <span className="typing-dot-3 h-1.5 w-1.5 rounded-full bg-[#636368]" />
                    </span>
                  ) : (
                    <p className="text-[15.5px] leading-[1.55] text-[#636368]">{item.a}</p>
                  )}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
