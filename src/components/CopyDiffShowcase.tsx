"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const DIFF_CASES = [
  {
    id: "remont",
    label: "Ремонт квартир",
    image: "/specimens/remont-bez-doplat-md.jpg",
    handle: "@remont.smeta · Meta & РСЯ",
    badHeadline: "Качественный дизайнерский ремонт квартир под ключ от команды профессионалов",
    goodHeadline: "Ремонт без сюрпризов в смете · Фиксируем 0 ₽ доплат в договоре за 90 дней",
    badLanding: "Оставьте заявку на бесплатную консультацию нашего специалиста",
    goodLanding: "Скачайте пример реальной сметы с печатью «0 ₽ доплат» и расчётом сроков за 1 минуту",
    statsCut: "Убрано 5 пустых штампов",
    statsProof: "Добавлен штамп «0 ₽ доплат»",
    outcome: "Цена заявки −44%",
  },
  {
    id: "auto",
    label: "Автоподбор",
    image: "/specimens/avtopodbor-140-md.jpg",
    handle: "@avtopodbor.msk · Telegram & РСЯ",
    badHeadline: "Надёжный подбор автомобилей с пробегом в Москве с гарантией качества",
    goodHeadline: "Не купи битую под видом идеала · Проверка по 140 пунктам, окупаемся торгом",
    badLanding: "Поможем выбрать лучший автомобиль под ваш бюджет. Звоните!",
    goodLanding: "Пришлите ссылку на объявление — проверим историю авто и назовём реальный резерв торга",
    statsCut: "Убрана общая вода",
    statsProof: "В кадре прибор 485 µm (шпаклёвка)",
    outcome: "CTR вырос в 2,6 раза",
  },
  {
    id: "b2b",
    label: "B2B-логистика",
    image: "/specimens/dostavka-kitay-md.jpg",
    handle: "@cargo.white · Яндекс РСЯ",
    badHeadline: "Быстрая и выгодная доставка грузов из Китая для вашего бизнеса",
    goodHeadline: "Белая доставка из Китая за 14 дней · Страховка 100% груза и полный пакет документов",
    badLanding: "Рассчитаем стоимость доставки груза по индивидуальному запросу",
    goodLanding: "Получите расчёт белой логистики со всеми закрывающими документами за 15 минут",
    statsCut: "Добавлен фильтр «белая + ГТД»",
    statsProof: "Пломба контейнера «14 дней»",
    outcome: "Отсекли 70% нецелевых кликов",
  },
];

export function CopyDiffShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = DIFF_CASES[activeIdx];

  return (
    <div className="space-y-5">
      {/* Плавные вкладки переключения примера */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[13px] font-medium text-[#6B6B70]">Посмотреть разбор ниши:</span>
        {DIFF_CASES.map((item, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition-all ${
                active
                  ? "bg-[#1D1D1F] text-white shadow-sm"
                  : "bg-[#F2F2F5] text-[#636368] hover:bg-[#E5E5EA] hover:text-[#1D1D1F]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Stuckon-style 50/50 Editorial Split Card: Visual Left + Live Redline Diff Right */}
      <div className="tactile-shadow overflow-hidden rounded-[24px] border border-[#E5E5EA] bg-white">
        <div className="grid lg:grid-cols-12">
          {/* Left: Real Ad Visual */}
          <div className="relative bg-[#F5F5F7] p-6 sm:p-8 lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-[300px] overflow-hidden rounded-[18px] border border-black/8 bg-white shadow-md">
              <img
                src={current.image}
                alt={current.label}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          {/* Right: Live Redline Copy & Landing Page Bridge Editor */}
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7">
            <div>
              {/* Top status bar inside editor */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1D1D1F] text-[11px] font-bold text-[#C8FF00]">
                    A
                  </span>
                  <div>
                    <div className="text-[14px] font-semibold text-[#1D1D1F]">{current.handle}</div>
                    <div className="text-[12px] text-[#6B6B70]">
                      Пересборка связки «Объявление → Первый экран сайта»
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-[12px] font-semibold text-[#15803D]">
                  <Check className="h-3.5 w-3.5" />
                  Готово в тест · 48ч
                </span>
              </div>

              {/* Diff Block 1: Ad Headline */}
              <div className="mt-6 space-y-2.5">
                <div className="text-[12px] font-medium text-[#6B6B70]">
                  1. Заголовок и оффер на самом макете
                </div>
                <div className="rounded-2xl bg-[#F5F5F7] p-4 text-[15px] leading-relaxed">
                  <div className="text-[#636368]">
                    <span className="mr-2 inline-block rounded bg-[#FDE2E8] px-1.5 py-0.5 text-[11px] font-semibold text-[#BE123C]">
                      Было
                    </span>
                    <del className="rounded bg-[#FDE2E8]/70 px-1 text-[#9F1239] decoration-[#BE123C]/60">
                      {current.badHeadline}
                    </del>
                  </div>
                  <div className="mt-3 font-medium text-[#1D1D1F]">
                    <span className="mr-2 inline-block rounded bg-[#C8FF00] px-1.5 py-0.5 text-[11px] font-semibold text-[#1D1D1F]">
                      Стало
                    </span>
                    <span className="rounded bg-[#ECFCCB] px-1.5 py-0.5 text-[#1D1D1F]">
                      {current.goodHeadline}
                    </span>
                    <span className="editor-caret ml-1 inline-block h-4 w-[2px] align-middle bg-[#1D1D1F]" />
                  </div>
                </div>
              </div>

              {/* Diff Block 2: First Screen of Landing Page / Bot */}
              <div className="mt-5 space-y-2.5">
                <div className="text-[12px] font-medium text-[#6B6B70]">
                  2. Первый экран посадки (чтобы клик превратился в заявку)
                </div>
                <div className="rounded-2xl bg-[#F5F5F7] p-4 text-[14.5px] leading-relaxed">
                  <div className="text-[#636368]">
                    <del className="text-[#6B6B70] decoration-[#9F1239]/50">
                      {current.badLanding}
                    </del>
                  </div>
                  <div className="mt-2 font-medium text-[#1D1D1F]">→ {current.goodLanding}</div>
                </div>
              </div>
            </div>

            {/* Bottom Summary Chips */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5EA] pt-4 text-[13px]">
              <div className="flex flex-wrap items-center gap-2 text-[#636368]">
                <span className="rounded-full bg-[#F2F2F5] px-3 py-1">{current.statsCut}</span>
                <span className="rounded-full bg-[#F2F2F5] px-3 py-1">{current.statsProof}</span>
              </div>
              <span className="rounded-full bg-[#C8FF00] px-3.5 py-1 font-semibold text-[#1D1D1F]">
                {current.outcome}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
