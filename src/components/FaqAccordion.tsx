"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { getTelegramLink } from "@/lib/contacts";

const FAQS = [
  {
    q: "У нас уже есть таргетолог и дизайнер. Зачем нам вы?",
    a: "Таргетолог отвечает за настройки кабинета, а дизайнер ждёт готовое ТЗ. Между ними почти всегда пусто: некому системно искать причины падения кликабельности, придумывать новые болевые углы и связывать рекламу с первым экраном сайта. Мы закрываем именно эту задачу и отдаём таргетологу готовые пачки связок с одностраничным планом теста.",
  },
  {
    q: "Как вы запускаете работу за 48 часов вообще без наших ТЗ?",
    a: "Вместо анкет на 10 страниц мы проводим один 15-минутный созвон, изучаем статистику вашего рекламного кабинета, сам продукт, отзывы покупателей и посадочную страницу. Все смыслы, заголовки и макеты собираем сами.",
  },
  {
    q: "Вы делаете только статичные баннеры или видео тоже?",
    a: "Собираем те форматы, которые лучше всего отрабатывают в вашей нише: контрастную статику с твёрдым оффером, нативные форматы (заметки, карточки кейсов, до/после) и короткие динамичные видео-хуки с вариациями первых 2 секунд.",
  },
  {
    q: "Как устроена безопасная оплата 50 / 50 в первый месяц?",
    a: "Сумму 150 000 ₽ можно разделить на два этапа по 75 000 ₽. На первом этапе мы проводим аудит, готовим текст первого экрана посадки и за 48 часов запускаем стартовую матрицу 3×3. Вторые 75 000 ₽ вы вносите на 14-й день — только после того, как увидели скорость работы и первые реальные цифры в кабинете.",
  },
  {
    q: "Как проходит оплата — можно платить российской или зарубежной картой?",
    a: "Оплата проходит по официальной платёжной ссылке за 2 минуты: принимаются карты РФ, СБП и международные карты Visa / Mastercard. Сразу после оплаты фиксируем удобное окно на 15-минутный стартовый бриф.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [typingIdx, setTypingIdx] = useState<number | null>(null);
  const [customQuestion, setCustomQuestion] = useState("");

  useEffect(() => {
    if (typingIdx === null) return;
    const timer = setTimeout(() => {
      setTypingIdx(null);
    }, 340);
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
      : "Привет! Хочу задать вопрос по сопровождению трафика в ADLVR.";
    window.open(getTelegramLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-10">
      {/* Stuckon-inspired Interactive Question Sticker Card */}
      <div className="tactile-shadow max-w-[540px] rounded-[22px] border border-black/5 bg-[#EFEAFE] p-5 sm:p-6">
        <div className="text-[19px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
          Спросите про вашу нишу напрямую
        </div>
        <p className="mt-1 text-[13.5px] text-[#5B5478]">
          Напишите ваш проект, источник трафика или любой вопрос — откроется диалог в Telegram.
        </p>

        <form onSubmit={handleAskSubmit} className="mt-4">
          <div className="flex items-center gap-2 rounded-[14px] bg-[#E3DBF9] p-1.5 pl-4">
            <input
              type="text"
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
              placeholder="Например: онлайн-школа, 700к/мес в РСЯ — как зайдём?"
              className="w-full bg-transparent text-[14.5px] text-[#1D1D1F] placeholder-[#6D5BA3] outline-none"
            />
            <button
              type="submit"
              aria-label="Отправить вопрос в Telegram"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#1D1D1F] text-[#C8FF00] transition-transform hover:scale-105"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </form>

        <div className="mt-2.5 text-[12px] font-medium text-[#6B6385]">
          Отвечает лично стратег (обычно в течение 15–30 минут), без ботов и менеджеров.
        </div>
      </div>

      {/* Stuckon-style Hairline-Divided Conversational FAQ */}
      <div className="divide-y divide-[#E5E5EA] border-y border-[#E5E5EA]">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const isTyping = typingIdx === idx;

          return (
            <div key={item.q} className="py-5 sm:py-6">
              <button
                type="button"
                onClick={() => handleToggle(idx)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-baseline justify-between gap-6 text-left"
              >
                <span className="text-[17px] font-medium text-[#1D1D1F] sm:text-[18px]">
                  {item.q}
                </span>
                <span className="shrink-0 text-[14px] font-medium text-[#3F6212] underline decoration-[#3F6212]/35 underline-offset-4">
                  {isOpen ? "Свернуть" : "Ответ"}
                </span>
              </button>

              {isOpen ? (
                <div className="mt-3.5 max-w-3xl">
                  {isTyping ? (
                    <div className="inline-flex items-center gap-2 text-[13px] text-[#6B6B70]">
                      <span>ADLVR печатает</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F2F5] px-2.5 py-1.5">
                        <span className="typing-dot-1 h-1.5 w-1.5 rounded-full bg-[#636368]" />
                        <span className="typing-dot-2 h-1.5 w-1.5 rounded-full bg-[#636368]" />
                        <span className="typing-dot-3 h-1.5 w-1.5 rounded-full bg-[#636368]" />
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="text-[12px] font-medium text-[#6B6B70]">ADLVR отвечает</div>
                      <p className="text-[16px] leading-[1.58] text-[#636368]">{item.a}</p>
                    </div>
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
