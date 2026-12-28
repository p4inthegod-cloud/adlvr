"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getTelegramLink } from "@/lib/contacts";

function formatRub(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
}

export function FatigueCalculator() {
  const [monthlySpend, setMonthlySpend] = useState<number>(900000);
  const [cplGrowth, setCplGrowth] = useState<number>(40);

  // Share of monthly ad spend burned solely due to CPL growth (+X%) vs fresh baseline
  const monthlyLoss = monthlySpend * (cplGrowth / (100 + cplGrowth));
  const dailyLoss = monthlyLoss / 30;
  const paybackDays = Math.max(2, Math.round(150000 / Math.max(1, dailyLoss)));

  const prefill = `Привет! Посчитал на сайте ADLVR: наш бюджет около ${formatRub(
    monthlySpend
  )} ₽/мес, заявки подорожали примерно на +${cplGrowth}%. Хочу разобрать текущую связку и снизить цену лида.`;

  return (
    <div className="grid gap-8 rounded-3xl border border-white/12 bg-[#0B0B0E] p-7 sm:p-10 lg:grid-cols-12 lg:gap-10">
      {/* Левая часть: 2 простых ползунка */}
      <div className="flex flex-col justify-between space-y-8 lg:col-span-7">
        <div>
          <p className="text-sm font-medium text-[#C8FF00]">Калькулятор потерь на выгорании</p>
          <h2 className="mt-2 text-2xl leading-[1.15] font-bold tracking-[-0.02em] text-balance text-white sm:text-4xl">
            Посчитайте, сколько бюджета сгорает впустую на&nbsp;уставших креативах
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B8B8C2]">
            Укажите ваш примерный месячный бюджет и&nbsp;на&nbsp;сколько выросла цена заявки
            по&nbsp;сравнению со&nbsp;свежим запуском.
          </p>
        </div>

        <div className="space-y-7">
          {/* Ползунок 1: Бюджет */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor="budget-slider" className="text-base font-medium text-zinc-200">
                Рекламный бюджет в месяц
              </label>
              <span className="num-clean text-2xl font-bold tracking-[-0.02em] text-white">
                {formatRub(monthlySpend)} ₽
              </span>
            </div>
            <input
              id="budget-slider"
              type="range"
              min={300000}
              max={5000000}
              step={50000}
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(Number(e.target.value))}
              className="lime-slider"
            />
            <div className="num-clean flex justify-between text-xs text-zinc-500">
              <span>300 тыс. ₽</span>
              <span>1,5 млн ₽</span>
              <span>3 млн ₽</span>
              <span>5 млн ₽</span>
            </div>
          </div>

          {/* Ползунок 2: Рост цены заявки */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor="growth-slider" className="text-base font-medium text-zinc-200">
                На сколько подорожала заявка
              </label>
              <span className="num-clean text-2xl font-bold tracking-[-0.02em] text-[#C8FF00]">
                +{cplGrowth}%
              </span>
            </div>
            <input
              id="growth-slider"
              type="range"
              min={15}
              max={75}
              step={5}
              value={cplGrowth}
              onChange={(e) => setCplGrowth(Number(e.target.value))}
              className="lime-slider"
            />
            <div className="flex justify-between text-xs text-zinc-500">
              <span>+15% (начало спада)</span>
              <span>+40% (частое выгорание)</span>
              <span>+75% (сильный перегрев)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Правая часть: Наглядный итог в рублях */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#C8FF00]/30 bg-black p-7 sm:p-8 lg:col-span-5">
        <div className="space-y-6">
          <div>
            <p className="text-sm text-zinc-400">Переплата за пустые и дорогие клики в месяц</p>
            <div className="num-clean mt-1.5 text-3xl font-bold tracking-[-0.025em] text-[#C8FF00] sm:text-4xl">
              {formatRub(monthlyLoss)} ₽
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-5">
            <div>
              <p className="text-xs text-zinc-400">Теряется за 1 день</p>
              <div className="num-clean mt-1 text-xl font-bold text-white">
                {formatRub(dailyLoss)} ₽
              </div>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Окупаемость месяца ADLVR</p>
              <div className="num-clean mt-1 text-xl font-bold text-[#C8FF00]">
                ~{paybackDays} {paybackDays < 5 ? "дня" : "дней"}
              </div>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#B8B8C2]">
            Первую матрицу из 9 свежих связок мы выдаём за 48 часов — быстрее, чем выгорание съест
            ещё одну неделю вашего рекламного бюджета.
          </p>
        </div>

        <a
          href={getTelegramLink(prefill)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-lime mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-base"
        >
          <span>Разобрать мою рекламу в Telegram</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
