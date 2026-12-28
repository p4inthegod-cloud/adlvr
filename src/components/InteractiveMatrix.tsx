"use client";

import { useState } from "react";
import { Crosshair, Flame, Layers, Sparkles, TrendingUp } from "lucide-react";

type PlatformKey = "meta" | "telegram" | "rsya";

interface MatrixCell {
  id: string;
  angleIndex: number;
  formatIndex: number;
  code: string;
  shortTitle: string;
  hookExample: string;
  visualMechanic: string;
  metricTarget: string;
  whyItWorks: string;
}

const PLATFORMS: { key: PlatformKey; label: string; spec: string }[] = [
  {
    key: "meta",
    label: "Meta Ads (FB / IG)",
    spec: "Форматы 4:5 Feed + 9:16 Reels/Stories · Алгоритм Andromeda любит разнообразие углов, а не ресайзы одного макета",
  },
  {
    key: "telegram",
    label: "Telegram Ads & Посевы",
    spec: "16:9 / 1:1 + короткие видео-хуки · Решает связка «жёсткий фильтр аватара в первой строке + первый экран бота/канала»",
  },
  {
    key: "rsya",
    label: "Яндекс Директ (РСЯ)",
    spec: "1:1 / 4:3 / 16:9 · Высокий визуальный шум площадок — пробивается только контрастным физическим пруфом за 0.3 сек",
  },
];

const ANGLES = [
  {
    code: "УГОЛ 01",
    name: "Острая боль и цена ошибки",
    desc: "Бьёт в прямую финансовую потерю или риск, который клиент терпит прямо сейчас",
  },
  {
    code: "УГОЛ 02",
    name: "Твёрдый механизм и цифра",
    desc: "Показывает измеримый факт, скорость или гарантию без рекламной воды",
  },
  {
    code: "УГОЛ 03",
    name: "Слом старого способа",
    desc: "Объясняет, почему привычное решение конкурентов больше не окупается",
  },
];

const FORMATS = [
  {
    code: "ФОРМАТ A",
    name: "Pattern Interrupt / Натив",
  },
  {
    code: "ФОРМАТ B",
    name: "Твёрдый оффер с цифрой",
  },
  {
    code: "ФОРМАТ C",
    name: "Кейс / Видео-хук (0–2 сек)",
  },
];

const CELLS: MatrixCell[] = [
  {
    id: "A1",
    angleIndex: 0,
    formatIndex: 0,
    code: "A1",
    shortTitle: "Нативный срыв слепоты через боль",
    hookExample: "«Частота 2.9 — момент, когда ваш рекламный бюджет начинает греть воздух»",
    visualMechanic:
      "Скриншот реального графика падения CTR / прибора / документа с крупным контрастным акцентом вместо «глянцевого баннера».",
    metricTarget: "↑ CTR на выгоревшей аудитории (+40–90%)",
    whyItWorks:
      "Мозг не считывает макет как рекламу в первые 0.3 секунды — включается любопытство и узнавание собственной проблемы.",
  },
  {
    id: "B1",
    angleIndex: 0,
    formatIndex: 1,
    code: "B1",
    shortTitle: "Жёсткая цена ошибки + защита",
    hookExample: "«Не потеряйте квартиру из-за чужих долгов · Проверка по 37 базам за 24 часа»",
    visualMechanic:
      "Один физический объект-доказательство на 65% кадра (печать «0 РИСКОВ», толщиномер «485 µm», акт с цифрой) + максимум 3 уровня текста.",
    metricTarget: "↑ Квалификация клика · ↓ мусорных заявок",
    whyItWorks:
      "Отсекает зевак и моментально цепляет тех, кто уже находится в точке принятия решения и боится ошибиться.",
  },
  {
    id: "C1",
    angleIndex: 0,
    formatIndex: 2,
    code: "C1",
    shortTitle: "Видео-хук 0–2 сек: разбор утечки",
    hookExample: "«3 признака на первом экране сайта, из-за которых вы теряете половину оплаченных кликов»",
    visualMechanic:
      "Динамический зум в реальный экран / сплит «было → стало» в первые 1.5 секунды без долгих логотипов и приветствий.",
    metricTarget: "↑ Thumbstop Ratio (>30%) · ↓ CPC",
    whyItWorks:
      "Удерживает первые 3 секунды просмотра, за счёт чего рекламный аукцион даёт более дешёвый CPM и приоритет в откруте.",
  },
  {
    id: "A2",
    angleIndex: 1,
    formatIndex: 0,
    code: "A2",
    shortTitle: "Нативная демонстрация механизма",
    hookExample: "«Как выглядит сплит-матрица из 9 связок, которую мы собираем за 48 часов без вашего ТЗ»",
    visualMechanic:
      "Живой интерфейс таблицы тестов / схемы / рабочего артефакта изнутри продукта — эффект «подглядывания за кулисы».",
    metricTarget: "↑ Доверие холодного трафика · ↑ время на посадке",
    whyItWorks:
      "Вместо пустых обещаний «высокого качества» клиент своими глазами видит инженерную систему ещё до клика.",
  },
  {
    id: "B2",
    angleIndex: 1,
    formatIndex: 1,
    code: "B2",
    shortTitle: "Конкретная цифра + нулевое трение",
    hookExample: "«Ремонт без сюрпризов в смете · Фиксируем 0 ₽ доплат в договоре · Под ключ за 90 дней»",
    visualMechanic:
      "Контрастная редакционная типографика с крупной цифрой срока/гарантии и гео- или бюджетным фильтром в верхней строке.",
    metricTarget: "↑ Конверсия из клика в заявку (CR1)",
    whyItWorks:
      "Обнуляет знаменатель Уравнения Ценности Хормози: клиент сразу понимает срок, конечный результат и снятие риска.",
  },
  {
    id: "C2",
    angleIndex: 1,
    formatIndex: 2,
    code: "C2",
    shortTitle: "Мини-кейс в цифрах за 12 секунд",
    hookExample: "«Снизили CPL с 2 450 ₽ до 1 180 ₽ за 6 дней — поменяли всего один угол захода и заголовок бота»",
    visualMechanic:
      "Быстрая нарезка: старый выгоревший макет → новый угол боли → карточка метрик до/после с чётким выводом.",
    metricTarget: "↑ Конверсия прогретого ретаргетинга и LAL",
    whyItWorks:
      "Закрывает вопрос «Сработает ли это у меня?» через конкретную причинно-следственную связь, а не магию.",
  },
  {
    id: "A3",
    angleIndex: 2,
    formatIndex: 0,
    code: "A3",
    shortTitle: "Поляризация против старого подхода",
    hookExample: "«Почему 5 новых фонов от дизайнера никогда не спасут выгоревшую рекламную связку»",
    visualMechanic:
      "Резкий редакционный постер или нативная заметка со сравнением двух подходов («рисуем красиво» vs «тестируем углы боли»).",
    metricTarget: "↑ Отстройка от конкурентов · Category of One",
    whyItWorks:
      "Переводит ваш продукт в «категорию из одного»: после такого объявления клиент перестаёт сравнивать вас по цене с демпингом.",
  },
  {
    id: "B3",
    angleIndex: 2,
    formatIndex: 1,
    code: "B3",
    shortTitle: "Сравнительная математика выгоды",
    hookExample: "«15 минут брифа вместо 12 страниц ТЗ → 9 готовых рекламных гипотез в кабинете через 48 часов»",
    visualMechanic:
      "Сплит-экран «Старый путь (2 недели согласований) / Новый путь (48 часов до теста)» с предельно читаемой иерархией.",
    metricTarget: "↑ Заявки от занятых ЛПР и собственников",
    whyItWorks:
      "Платёжеспособные клиенты покупают скорость и экономию собственного внимания («Быстро побеждает бесплатно»).",
  },
  {
    id: "C3",
    angleIndex: 2,
    formatIndex: 2,
    code: "C3",
    shortTitle: "Видео-сравнение + переворот риска",
    hookExample: "«Если наша матрица 3×3 не побьёт ваш лучший CTR — мы пересобираем вторую пачку за свой счёт»",
    visualMechanic:
      "Прямой текстово-графический моушн-ролик с разбором гарантии и призывом на быстрый низкострессовый шаг (разбор за 24ч).",
    metricTarget: "↓ Стоимость дожима сомневающихся лидов",
    whyItWorks:
      "Снимает главное возражение любой B2B-сделки — страх потерять деньги и время на очередного подрядчика.",
  },
];

export function InteractiveMatrix() {
  const [platform, setPlatform] = useState<PlatformKey>("meta");
  const [selectedId, setSelectedId] = useState<string>("B1");

  const activePlatform = PLATFORMS.find((p) => p.key === platform) ?? PLATFORMS[0];
  const activeCell = CELLS.find((c) => c.id === selectedId) ?? CELLS[1];

  return (
    <div className="space-y-6">
      {/* Platform Switcher Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0A0A0D] p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Рекламные площадки">
          {PLATFORMS.map((p) => {
            const isActive = p.key === platform;
            return (
              <button
                key={p.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setPlatform(p.key)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-[#C8FF00] text-black shadow-[0_0_20px_rgba(200,255,0,0.25)]"
                    : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <p className="max-w-md text-xs leading-relaxed text-zinc-400">{activePlatform.spec}</p>
      </div>

      {/* Main 3x3 Interactive Grid + Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: 3x3 Grid */}
        <div className="rounded-2xl border border-white/10 bg-[#09090C] p-4 sm:p-6 lg:col-span-7">
          {/* Column Headers */}
          <div className="mb-3 hidden grid-cols-3 gap-3 sm:grid">
            {FORMATS.map((fmt) => (
              <div
                key={fmt.code}
                className="rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2"
              >
                <div className="font-mono-tech text-[10px] tracking-wider text-[#C8FF00]">
                  {fmt.code}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-white">{fmt.name}</div>
              </div>
            ))}
          </div>

          {/* 3 Rows of Angles */}
          <div className="space-y-4">
            {ANGLES.map((angle, rowIdx) => {
              const rowCells = CELLS.filter((c) => c.angleIndex === rowIdx);
              return (
                <div key={angle.code} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 px-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-[11px] font-semibold text-[#C8FF00]">
                        {angle.code}
                      </span>
                      <span className="text-xs font-semibold text-zinc-200">{angle.name}</span>
                    </div>
                    <span className="hidden text-[11px] text-zinc-500 md:inline">{angle.desc}</span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {rowCells.map((cell) => {
                      const isSelected = cell.id === selectedId;
                      const fmt = FORMATS[cell.formatIndex];
                      return (
                        <button
                          key={cell.id}
                          type="button"
                          onClick={() => setSelectedId(cell.id)}
                          className={`group relative flex cursor-pointer flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                            isSelected
                              ? "border-[#C8FF00] bg-[#C8FF00]/[0.09] shadow-[0_0_28px_-6px_rgba(200,255,0,0.3)]"
                              : "border-white/10 bg-black/70 hover:border-white/25 hover:bg-white/[0.04]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-mono-tech rounded px-1.5 py-0.5 text-[11px] font-bold ${
                                isSelected
                                  ? "bg-[#C8FF00] text-black"
                                  : "bg-white/10 text-zinc-300 group-hover:text-white"
                              }`}
                            >
                              {cell.code}
                            </span>
                            <span className="font-mono-tech text-[10px] text-zinc-500 sm:hidden">
                              {fmt.name}
                            </span>
                          </div>
                          <div className="mt-3 text-xs leading-snug font-semibold text-white">
                            {cell.shortTitle}
                          </div>
                          <div className="mt-2 truncate font-mono-tech text-[10px] text-zinc-400">
                            {cell.metricTarget}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
            <span>Нажмите на любую из 9 ячеек, чтобы разобрать механику связки</span>
            <span className="font-mono-tech text-[#C8FF00]">3 × 3 = 9 ГИПОТЕЗ ЗА 48Ч</span>
          </div>
        </div>

        {/* Right: Active Cell Inspector */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#C8FF00]/35 bg-gradient-to-b from-[#C8FF00]/[0.07] via-[#0D0D11] to-[#09090C] p-6 lg:col-span-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <div className="font-mono-tech text-[11px] tracking-wider text-[#C8FF00] uppercase">
                  Ячейка {activeCell.code} · {ANGLES[activeCell.angleIndex].code} ×{" "}
                  {FORMATS[activeCell.formatIndex].code}
                </div>
                <h3 className="mt-1 text-lg font-bold text-white">{activeCell.shortTitle}</h3>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C8FF00] font-mono-tech text-sm font-extrabold text-black">
                {activeCell.code}
              </span>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-white/10 bg-black/60 p-4">
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-wider text-zinc-400 uppercase">
                  <Flame className="h-3.5 w-3.5 text-[#C8FF00]" />
                  <span>Пример хука / первого экрана объявления</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed font-semibold text-white">
                  {activeCell.hookExample}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-wider text-zinc-400 uppercase">
                  <Layers className="h-3.5 w-3.5 text-[#C8FF00]" />
                  <span>Визуальный пруф за 0.3 секунды</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {activeCell.visualMechanic}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-wider text-zinc-400 uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#C8FF00]" />
                  <span>Почему пробивает аукцион</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {activeCell.whyItWorks}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[#C8FF00]/25 bg-[#C8FF00]/[0.08] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-mono-tech text-[11px] font-medium text-zinc-300">
                <TrendingUp className="h-4 w-4 text-[#C8FF00]" />
                Целевая метрика ячейки:
              </span>
              <span className="font-mono-tech text-xs font-bold text-[#C8FF00]">
                {activeCell.metricTarget}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
