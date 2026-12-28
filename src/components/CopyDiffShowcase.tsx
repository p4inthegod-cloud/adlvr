"use client";

import { useState } from "react";

const DIFF_CASES = [
  {
    id: "services",
    label: "Услуги с высоким чеком",
    badAd: "Качественный ремонт квартир под ключ любой сложности от команды профессионалов",
    goodAd: "Ремонт без сюрпризов в смете · Фиксируем 0 ₽ доплат в договоре за 90 дней",
    badLanding: "Оставьте заявку на бесплатную консультацию нашего специалиста",
    goodLanding: "Скачайте пример договора с фиксированной сметой и расчётом сроков за 1 минуту",
    result: "Цена заявки −44%",
  },
  {
    id: "edtech",
    label: "Онлайн-продукт / обучение",
    badAd: "Авторский курс по выходу на новый уровень дохода с поддержкой кураторов",
    goodAd: "Пошаговый спринт на 14 дней · Первые 3 клиента по готовым шаблонам без холодных звонков",
    badLanding: "Запишитесь на бесплатный вебинар и узнайте все подробности программы",
    goodLanding: "Заберите разбор 3 рабочих связок в боте и проверьте формат до покупки",
    result: "CTR вырос в 2,4 раза",
  },
  {
    id: "b2b",
    label: "B2B и логистика",
    badAd: "Быстрая и выгодная доставка грузов для вашего бизнеса по лучшим тарифам",
    goodAd: "Белая доставка партии за 14 дней · Страховка 100% груза и полный пакет закрывающих документов",
    badLanding: "Рассчитаем стоимость доставки по индивидуальному запросу",
    goodLanding: "Получите точный расчёт белой логистики со всеми документами за 15 минут",
    result: "Отсекли 70% пустых кликов",
  },
];

export function CopyDiffShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = DIFF_CASES[activeIdx];

  return (
    <div className="space-y-4">
      {/* Переключатель сфер без фейковых @ников */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {DIFF_CASES.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-all ${
                  active
                    ? "bg-[#1D1D1F] text-white shadow-xs"
                    : "bg-white text-[#636368] border border-[#E5E5EA] hover:text-[#1D1D1F]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <span className="num-clean rounded-full bg-[#C8FF00] px-3.5 py-1 text-[13px] font-bold text-[#1D1D1F]">
          {current.result}
        </span>
      </div>

      {/* Компактная двухколоночная карточка без пустых серых полей */}
      <div className="tactile-shadow grid gap-4 rounded-[22px] border border-[#E5E5EA] bg-white p-5 sm:p-7 lg:grid-cols-2">
        {/* Колонка 1: В объявлении */}
        <div className="rounded-2xl bg-[#F5F5F7] p-5">
          <div className="text-[12.5px] font-semibold text-[#6B6B70]">
            1. Оффер в рекламном макете
          </div>

          <div className="mt-3 text-[15px] leading-relaxed text-[#636368]">
            <span className="mr-2 inline-block rounded bg-[#FDE2E8] px-1.5 py-0.5 text-[11px] font-semibold text-[#BE123C]">
              Было
            </span>
            <del className="text-[#8E5160] decoration-[#BE123C]/55">{current.badAd}</del>
          </div>

          <div className="mt-3.5 text-[16px] leading-snug font-semibold text-[#1D1D1F]">
            <span className="mr-2 inline-block rounded bg-[#C8FF00] px-1.5 py-0.5 text-[11px] font-bold text-[#1D1D1F]">
              Стало
            </span>
            <span className="rounded bg-[#ECFCCB] px-1 py-0.5">{current.goodAd}</span>
          </div>
        </div>

        {/* Колонка 2: Первый экран посадки */}
        <div className="rounded-2xl bg-[#F5F5F7] p-5">
          <div className="text-[12.5px] font-semibold text-[#6B6B70]">
            2. Первый экран сайта или Telegram-бота
          </div>

          <div className="mt-3 text-[15px] leading-relaxed text-[#636368]">
            <span className="mr-2 inline-block rounded bg-[#FDE2E8] px-1.5 py-0.5 text-[11px] font-semibold text-[#BE123C]">
              Было
            </span>
            <del className="text-[#8E5160] decoration-[#BE123C]/55">{current.badLanding}</del>
          </div>

          <div className="mt-3.5 text-[16px] leading-snug font-semibold text-[#1D1D1F]">
            <span className="mr-2 inline-block rounded bg-[#C8FF00] px-1.5 py-0.5 text-[11px] font-bold text-[#1D1D1F]">
              Стало
            </span>
            <span className="rounded bg-[#ECFCCB] px-1 py-0.5">{current.goodLanding}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
