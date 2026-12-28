"use client";

import { useState } from "react";
import { ArrowUpRight, AlertTriangle } from "lucide-react";
import { getTelegramLink } from "@/lib/contacts";

function formatRub(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
}

export function FatigueCalculator() {
  const [monthlySpend, setMonthlySpend] = useState<number>(900000);
  const [cplInflationPct, setCplInflationPct] = useState<number>(40);

  // If CPL grew by +X% due to ad fatigue, share of spend wasted vs healthy baseline = X / (100 + X)
  const monthlyWaste = monthlySpend * (cplInflationPct / (100 + cplInflationPct));
  const dailyWaste = monthlyWaste / 30;
  const retainerCost = 150000;
  const paybackDays = Math.max(2, Math.round(retainerCost / Math.max(1, dailyWaste)));

  const prefill = `Привет! Посчитал на сайте ADLVR: наш бюджет ~${formatRub(
    monthlySpend
  )} ₽/мес, просадка на выгорании ~${cplInflationPct}%. Хочу разобрать текущие связки и остановить переплату за лид.`;

  return (
    <div className="grid gap-8 rounded-3xl border border-white/15 bg-[#09090C] p-6 sm:p-10 lg:grid-cols-12">
      {/* Sliders Column */}
      <div className="flex flex-col justify-between space-y-8 lg:col-span-7">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono-tech text-[11px] text-[#C8FF00]">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>МАТЕМАТИКА БЕЗДЕЙСТВИЯ (AD FATIGUE)</span>
          </div>
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Посчитайте, сколько денег сжигает выгоревшая реклама каждый месяц
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Когда частота показов переваливает за 2.5–3, CTR падает, а аукцион штрафует вас дорогим
            кликом. Даже без роста бюджета вы получаете на 25–45% меньше заявок за те же деньги.
          </p>
        </div>

        <div className="space-y-7">
          {/* Spend Slider */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <label
                htmlFor="spend-range"
                className="text-sm font-medium text-zinc-300"
              >
                Ваш рекламный бюджет в месяц
              </label>
              <span className="font-mono-tech text-xl font-bold text-white sm:text-2xl">
                {formatRub(monthlySpend)} ₽
              </span>
            </div>
            <input
              id="spend-range"
              type="range"
              min={300000}
              max={5000000}
              step={50000}
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(Number(e.target.value))}
              className="lime-slider"
            />
            <div className="flex justify-between font-mono-tech text-[11px] text-zinc-500">
              <span>300 000 ₽</span>
              <span>1 500 000 ₽</span>
              <span>3 000 000 ₽</span>
              <span>5 000 000 ₽</span>
            </div>
          </div>

          {/* CPL Inflation Slider */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <label
                htmlFor="inflation-range"
                className="text-sm font-medium text-zinc-300"
              >
                Рост цены заявки (CPL) на уставших креативах
              </label>
              <span className="font-mono-tech text-xl font-bold text-[#C8FF00] sm:text-2xl">
                +{cplInflationPct}%
              </span>
            </div>
            <input
              id="inflation-range"
              type="range"
              min={15}
              max={75}
              step={5}
              value={cplInflationPct}
              onChange={(e) => setCplInflationPct(Number(e.target.value))}
              className="lime-slider"
            />
            <div className="flex justify-between font-mono-tech text-[11px] text-zinc-500">
              <span>+15% (лёгкая усталость)</span>
              <span>+40% (типичное выгорание)</span>
              <span>+75% (слив бюджета)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Results Card Column */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#C8FF00]/35 bg-black p-6 sm:p-7 lg:col-span-5">
        <div className="space-y-6">
          <div>
            <div className="font-mono-tech text-[11px] tracking-wider text-zinc-400 uppercase">
              Переплата за воздух в месяц
            </div>
            <div className="mt-1 font-mono-tech text-3xl font-extrabold tracking-tight text-[#C8FF00] sm:text-4xl">
              {formatRub(monthlyWaste)} ₽
            </div>
            <p className="mt-1.5 text-xs text-zinc-400">
              Бюджет, который уходит не на новых клиентов, а на компенсацию баннерной слепоты.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 border-y border-white/10 py-4">
            <div>
              <div className="font-mono-tech text-[10px] tracking-wider text-zinc-500 uppercase">
                Утечка за 24 часа
              </div>
              <div className="mt-1 font-mono-tech text-lg font-bold text-white">
                {formatRub(dailyWaste)} ₽ / день
              </div>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] tracking-wider text-zinc-500 uppercase">
                Окупаемость ADLVR
              </div>
              <div className="mt-1 font-mono-tech text-lg font-bold text-[#C8FF00]">
                ~{paybackDays} {paybackDays < 5 ? "дня" : "дней"}
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-zinc-300">
            Первая боевая матрица <span className="font-semibold text-white">3×3</span> выходит
            в&nbsp;тест уже через <span className="font-semibold text-[#C8FF00]">48 часов</span>{" "}
            после 15-минутного брифа — быстрее, чем выгорание съест очередную неделю бюджета.
          </p>
        </div>

        <a
          href={getTelegramLink(prefill)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-lime mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm"
        >
          <span>Остановить слив бюджета в Telegram</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
