import { Check, X } from "lucide-react";

const ANGLES = [
  {
    name: "Угол 1 · Острая боль",
    sub: "Какую потерю закрываем сейчас",
    cells: [
      { label: "Боль × Натив", state: "test", note: "Тест" },
      { label: "Боль × Прямой оффер", state: "winner", note: "В масштаб" },
      { label: "Боль × Видео 0–2 сек", state: "test", note: "В работе" },
    ],
  },
  {
    name: "Угол 2 · Твёрдая цифра",
    sub: "Точный срок, выгода или условие",
    cells: [
      { label: "Цифра × Натив", state: "cut", note: "Стоп" },
      { label: "Цифра × Прямой оффер", state: "test", note: "В работе" },
      { label: "Цифра × Видео 0–2 сек", state: "cut", note: "Стоп" },
    ],
  },
  {
    name: "Угол 3 · Снятие страха",
    sub: "Главное сомнение перед покупкой",
    cells: [
      { label: "Страх × Натив", state: "test", note: "Тест" },
      { label: "Страх × Прямой оффер", state: "cut", note: "Стоп" },
      { label: "Страх × Видео 0–2 сек", state: "winner", note: "В масштаб" },
    ],
  },
];

export function MatrixVisualMap() {
  return (
    <div className="tactile-shadow rounded-[24px] border border-[#E5E5EA] bg-white p-6 sm:p-8">
      {/* Верхнее простое объяснение формулы 3 × 3 = 9 */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5EA] pb-6 xl:flex-row xl:items-center">
        <div className="flex flex-wrap items-center gap-2 text-[15px] sm:text-[16px]">
          <span className="whitespace-nowrap rounded-xl bg-[#F5F5F7] px-3.5 py-2 font-semibold text-[#1D1D1F]">
            3 повода купить
          </span>
          <span className="font-bold text-[#636368]">×</span>
          <span className="whitespace-nowrap rounded-xl bg-[#F5F5F7] px-3.5 py-2 font-semibold text-[#1D1D1F]">
            3 формата подачи
          </span>
          <span className="font-bold text-[#636368]">=</span>
          <span className="whitespace-nowrap rounded-xl bg-[#C8FF00] px-3.5 py-2 font-bold text-[#1D1D1F]">
            9 гипотез за 48 часов
          </span>
        </div>

        <div className="text-[13.5px] text-[#636368]">
          На 3–4 день теста отключаем дорогие заходы и переводим бюджет в лидеров
        </div>
      </div>

      {/* Шапка форматов */}
      <div className="mt-6 hidden grid-cols-12 gap-3 text-[13px] font-semibold text-[#1D1D1F] lg:grid">
        <div className="col-span-3 pl-1 text-[#6B6B70] font-medium">Что говорим (смысл)</div>
        <div className="col-span-3 rounded-xl bg-[#F5F5F7] px-3.5 py-2.5">
          1. Нативная подача <span className="font-normal text-[#636368]">(не как баннер)</span>
        </div>
        <div className="col-span-3 rounded-xl bg-[#F5F5F7] px-3.5 py-2.5">
          2. Прямой оффер <span className="font-normal text-[#636368]">(суть за 0,3 сек)</span>
        </div>
        <div className="col-span-3 rounded-xl bg-[#F5F5F7] px-3.5 py-2.5">
          3. Видео-хук <span className="font-normal text-[#636368]">(первые 2 секунды)</span>
        </div>
      </div>

      {/* Сетка 3 × 3 */}
      <div className="mt-3 space-y-3">
        {ANGLES.map((row) => (
          <div
            key={row.name}
            className="grid grid-cols-1 gap-2.5 rounded-2xl border border-[#E5E5EA]/70 bg-[#FAFAFC] p-3.5 lg:grid-cols-12 lg:items-center lg:border-0 lg:bg-transparent lg:p-0"
          >
            <div className="lg:col-span-3 lg:pr-3">
              <div className="text-[15px] font-semibold text-[#1D1D1F]">{row.name}</div>
              <div className="text-[12.5px] text-[#6B6B70]">{row.sub}</div>
            </div>

            {row.cells.map((cell) => {
              const isWinner = cell.state === "winner";
              const isCut = cell.state === "cut";

              return (
                <div
                  key={cell.label}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 lg:col-span-3 ${
                    isWinner
                      ? "border-[#1D1D1F] bg-[#1D1D1F] text-white shadow-sm"
                      : isCut
                        ? "border-[#E5E5EA] bg-[#F5F5F7]/65 text-[#8E8E93]"
                        : "border-[#E5E5EA] bg-white text-[#1D1D1F]"
                  }`}
                >
                  <span className={`text-[13.5px] font-medium ${isCut ? "line-through" : ""}`}>
                    {cell.label}
                  </span>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      isWinner
                        ? "bg-[#C8FF00] text-[#1D1D1F]"
                        : isCut
                          ? "bg-[#E5E5EA]/80 text-[#636368]"
                          : "bg-[#ECFCCB] text-[#3F6212]"
                    }`}
                  >
                    {isWinner ? (
                      <Check className="h-3 w-3" />
                    ) : isCut ? (
                      <X className="h-3 w-3" />
                    ) : null}
                    {cell.note}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
