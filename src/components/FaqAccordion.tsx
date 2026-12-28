"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "У нас уже есть таргетолог и дизайнер. Зачем нам вы?",
    a: "Таргетолог отвечает за настройки кабинета, а дизайнер ждёт готовое ТЗ. Между ними почти всегда пусто: некому системно искать причины падения кликабельности, придумывать новые болевые углы и связывать рекламу с первым экраном сайта. Мы закрываем именно эту задачу и отдаём таргетологу готовые пачки связок с одностраничным планом теста.",
  },
  {
    q: "Как вы запускаете работу за 48 часов вообще без наших ТЗ?",
    a: "Вместо анкет на 10 страниц мы проводим один 15-минутный созвон, изучаем статистику вашего рекламного кабинета, сам продукт, отзывы покупателей и посадочную страницу. Все смыслы, заголовки и макеты мы собираем на своей стороне.",
  },
  {
    q: "Вы делаете только статичные баннеры или видео тоже?",
    a: "Собираем те форматы, которые лучше всего отрабатывают в вашей нише: контрастную статику с твёрдым оффером, нативные форматы (заметки, карточки кейсов, до/после) и короткие динамичные видео-хуки с вариациями первых 2 секунд.",
  },
  {
    q: "Как устроена безопасная оплата 50 / 50 (отложенный второй платёж)?",
    a: "В первый месяц работы сумму 150 000 ₽ можно разделить на два этапа по 75 000 ₽. На первом этапе мы проводим аудит, готовим рерайт первого экрана посадки и за 48 часов запускаем стартовую матрицу 3×3. Вторые 75 000 ₽ вы вносите на 14-й день — только после того, как увидели скорость работы и первые реальные цифры в кабинете.",
  },
  {
    q: "Как проходит оплата и можно ли платить зарубежной или российской картой?",
    a: "Оплата проходит по официальной платёжной ссылке за 2 минуты — принимаются как карты РФ и СБП, так и международные карты Visa / Mastercard в удобной валюте. Сразу после оплаты фиксируем окно на 15-минутный стартовый бриф.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#0B0B0E]">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="px-6 py-5 sm:px-8 sm:py-6">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
            >
              <span className="text-base font-semibold text-white sm:text-lg">{item.q}</span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? "border-[#C8FF00] bg-[#C8FF00] text-black"
                    : "border-white/15 text-zinc-400"
                }`}
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>

            {isOpen ? (
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#B8B8C2]">{item.a}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
