"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getTelegramLink } from "@/lib/contacts";

function formatRub(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
}

const PHONE_NOTIFICATIONS = [
  {
    time: "сейчас",
    title: "ADLVR · Сплит-тест матрицы 3×3",
    body: "Связка №2 (угол фиксированной сметы) вышла на CTR 3,2%. Отключили 3 дорогих объявления, бюджет перевели на лидера.",
  },
  {
    time: "вчера",
    title: "ADLVR · Защита от выгорания",
    body: "Частота на основной кампании дошла до 2,8. Загрузили 3 свежих заголовка и новый видео-хук на первые 2 секунды.",
  },
  {
    time: "Пн, 10:15",
    title: "ADLVR · Еженедельная сверка",
    body: "Средняя цена заявки за неделю снизилась с 2 340 ₽ до 1 290 ₽ (−44%). План гипотез на новую неделю в чате.",
  },
];

export function FatigueCalculator() {
  const [monthlySpend, setMonthlySpend] = useState<number>(900000);
  const [cplGrowth, setCplGrowth] = useState<number>(40);

  const monthlyLoss = monthlySpend * (cplGrowth / (100 + cplGrowth));
  const dailyLoss = monthlyLoss / 30;
  const paybackDays = Math.max(2, Math.round(150000 / Math.max(1, dailyLoss)));

  const prefill = `Привет! Посчитал на сайте ADLVR: наш бюджет около ${formatRub(
    monthlySpend
  )} ₽/мес, заявки подорожали примерно на +${cplGrowth}%. Хочу разобрать текущую связку и снизить цену лида.`;

  const spendPct = ((monthlySpend - 300000) / (5000000 - 300000)) * 100;
  const growthPct = ((cplGrowth - 15) / (75 - 15)) * 100;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
      {/* Left: Tactile Light-Mode Loss Calculator */}
      <div className="tactile-shadow flex flex-col justify-between rounded-[26px] border border-[#E5E5EA] bg-white p-7 sm:p-9 lg:col-span-7">
        <div className="space-y-7">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F2F2F5] px-3 py-1 text-[12.5px] font-medium text-[#1D1D1F]">
              <span>Математика выгорания рекламы</span>
            </div>
            <h3 className="mt-3 text-[24px] leading-[1.15] font-semibold tracking-[-0.02em] text-[#1D1D1F] sm:text-[28px]">
              Сколько вашего бюджета сгорает впустую каждый месяц
            </h3>
          </div>

          {/* Slider 1 */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor="budget-slider" className="text-[15px] font-medium text-[#636368]">
                Рекламный бюджет в месяц
              </label>
              <span className="num-clean text-[24px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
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

          {/* Slider 2 */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor="growth-slider" className="text-[15px] font-medium text-[#636368]">
                На сколько подорожала заявка на старых макетах
              </label>
              <span className="num-clean rounded-full bg-[#C8FF00] px-3 py-0.5 text-[18px] font-bold text-[#1D1D1F]">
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
              <span>+15% (лёгкий спад)</span>
              <span>+40% (частое выгорание)</span>
              <span>+75% (перегрев)</span>
            </div>
          </div>
        </div>

        {/* Bottom Readout Strip */}
        <div className="mt-8 rounded-2xl bg-[#F5F5F7] p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <div className="text-[12px] text-[#6B6B70]">Переплата в месяц</div>
              <div className="num-clean mt-1 text-[24px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
                {formatRub(monthlyLoss)} ₽
              </div>
            </div>
            <div>
              <div className="text-[12px] text-[#6B6B70]">Теряется за 1 день</div>
              <div className="num-clean mt-1 text-[24px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
                {formatRub(dailyLoss)} ₽
              </div>
            </div>
            <div>
              <div className="text-[12px] text-[#6B6B70]">Окупаемость месяца ADLVR</div>
              <div className="num-clean mt-1 inline-block rounded-lg bg-[#C8FF00] px-2.5 py-0.5 text-[21px] font-bold text-[#1D1D1F]">
                ~{paybackDays} {paybackDays < 5 ? "дня" : "дней"}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col items-stretch justify-between gap-3 border-t border-[#E5E5EA] pt-4 sm:flex-row sm:items-center">
            <p className="text-[13px] text-[#636368]">
              Первые 9 свежих связок выходят в тест уже через 48 часов.
            </p>
            <a
              href={getTelegramLink(prefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark-pill inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-3 text-[14px]"
            >
              <span>Остановить переплату</span>
              <ArrowUpRight className="h-4 w-4 text-[#C8FF00]" />
            </a>
          </div>
        </div>
      </div>

      {/* Right: Stuckon-style iOS Lock Screen Notifications Mockup ("Как это выглядит в вашем телефоне") */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#E5E5EA] bg-gradient-to-b from-[#1D1D1F] via-[#27272A] to-[#18181B] p-6 text-white sm:p-8 lg:col-span-5">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full opacity-25 blur-3xl"
          style={{ background: "#C8FF00" }}
        />

        {/* iOS Lock Screen Clock Header */}
        <div className="relative text-center">
          <div className="text-[13px] font-medium text-zinc-400">Понедельник · Без планёрок и ТЗ</div>
          <div className="num-clean mt-0.5 text-[52px] leading-none font-medium tracking-[-0.04em] text-white">
            09:41
          </div>
        </div>

        {/* 3 Frosted-Glass Stacked Notifications */}
        <div className="relative my-6 space-y-3">
          {PHONE_NOTIFICATIONS.map((note) => (
            <div
              key={note.title}
              className="rounded-2xl border border-white/12 bg-white/92 p-4 text-[#1D1D1F] shadow-lg backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-[6px] bg-[#1D1D1F] text-[10px] font-bold text-[#C8FF00]">
                    A
                  </span>
                  <span className="text-[13px] font-semibold text-[#1D1D1F]">{note.title}</span>
                </div>
                <span className="text-[11.5px] text-[#6B6B70]">{note.time}</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-snug text-[#454549]">{note.body}</p>
            </div>
          ))}
        </div>

        <p className="relative text-center text-[12.5px] text-zinc-400">
          Так выглядит работа с нашей стороны: без длинных презентаций — только короткие сводки и
          готовые связки в кабинете.
        </p>
      </div>
    </div>
  );
}
