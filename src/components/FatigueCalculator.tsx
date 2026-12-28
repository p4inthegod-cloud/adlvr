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

  const monthlyLoss = monthlySpend * (cplGrowth / (100 + cplGrowth));
  const dailyLoss = monthlyLoss / 30;
  const paybackDays = Math.max(2, Math.round(150000 / Math.max(1, dailyLoss)));

  const prefill = `Привет! Посчитал на сайте ADLVR: наш бюджет около ${formatRub(
    monthlySpend
  )} ₽/мес, заявки подорожали примерно на +${cplGrowth}%. Хочу обсудить снижение цены лида.`;

  const spendPct = ((monthlySpend - 300000) / (5000000 - 300000)) * 100;
  const growthPct = ((cplGrowth - 15) / (75 - 15)) * 100;

  return (
    <div className="tactile-shadow grid gap-6 rounded-[26px] border border-[#E5E5EA] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
      {/* Left: 2 Compact Sliders */}
      <div className="space-y-6 lg:col-span-7 lg:pr-4">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label htmlFor="budget-slider" className="text-[15px] font-medium text-[#636368]">
              Ваш рекламный бюджет в месяц
            </label>
            <span className="num-clean text-[28px] leading-none font-bold tracking-[-0.03em] text-[#1D1D1F]">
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
            style={{
              background: `linear-gradient(to right, #1D1D1F 0%, #1D1D1F ${spendPct}%, #E3E3E8 ${spendPct}%, #E3E3E8 100%)`,
            }}
            className="tactile-slider"
          />
          <div className="num-clean flex justify-between text-[12px] text-[#6B6B70]">
            <span>300 тыс. ₽</span>
            <span>1,5 млн ₽</span>
            <span>3 млн ₽</span>
            <span>5 млн ₽</span>
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label htmlFor="growth-slider" className="text-[15px] font-medium text-[#636368]">
              На сколько выросла цена заявки
            </label>
            <span className="num-clean rounded-full bg-[#C8FF00] px-3.5 py-0.5 text-[22px] font-bold text-[#1D1D1F]">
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
            style={{
              background: `linear-gradient(to right, #1D1D1F 0%, #1D1D1F ${growthPct}%, #E3E3E8 ${growthPct}%, #E3E3E8 100%)`,
            }}
            className="tactile-slider"
          />
          <div className="flex justify-between text-[12px] text-[#6B6B70]">
            <span>+15% (начало спада)</span>
            <span>+40% (выгорание)</span>
            <span>+75% (перегрев)</span>
          </div>
        </div>
      </div>

      {/* Right: Large High-Contrast Financial Readout */}
      <div className="rounded-[22px] bg-[#1D1D1F] p-6 text-white sm:p-7 lg:col-span-5">
        <div className="text-[13px] text-zinc-400">Сгорает на выгорании за месяц</div>
        <div className="num-clean mt-1 text-[38px] leading-none font-bold tracking-[-0.035em] text-[#C8FF00] sm:text-[44px]">
          {formatRub(monthlyLoss)} ₽
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 border-y border-white/12 py-4">
          <div>
            <div className="text-[12px] text-zinc-400">Теряется в день</div>
            <div className="num-clean mt-1 text-[22px] font-bold text-white">
              {formatRub(dailyLoss)} ₽
            </div>
          </div>
          <div>
            <div className="text-[12px] text-zinc-400">Окупаемость ADLVR</div>
            <div className="num-clean mt-1 text-[22px] font-bold text-[#C8FF00]">
              ~{paybackDays} {paybackDays < 5 ? "дня" : "дней"}
            </div>
          </div>
        </div>

        <a
          href={getTelegramLink(prefill)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-lime-pill mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px]"
        >
          <span>Обсудить снижение цены лида</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
