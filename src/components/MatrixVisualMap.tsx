import { Check, Sparkles, X } from "lucide-react";

const ROWS = [
  {
    angleTitle: "Угол 1 · Цена ошибки",
    angleHint: "Бьёт в потерю денег прямо сейчас",
    cells: [
      { title: "Заметка с расчётом переплаты", status: "test", metric: "1,8% CTR" },
      { title: "Прибор / акт с цифрой риска", status: "winner", metric: "3,4% CTR · Лидер" },
      { title: "Видео-разбор частой ошибки", status: "good", metric: "2,6% CTR" },
    ],
  },
  {
    angleTitle: "Угол 2 · Твёрдый срок и факт",
    angleHint: "Даёт опору рациональному покупателю",
    cells: [
      { title: "Скриншот живого процесса", status: "good", metric: "2,4% CTR" },
      { title: "Крупная цифра срока в договоре", status: "good", metric: "2,7% CTR" },
      { title: "Короткий кейс «было → стало»", status: "cut", metric: "0,9% · Отключён" },
    ],
  },
  {
    angleTitle: "Угол 3 · Снятие страха",
    angleHint: "Убирает главное недоверие к нише",
    cells: [
      { title: "Сравнение двух подходов", status: "cut", metric: "1,0% · Отключён" },
      { title: "Штамп «0 ₽ скрытых доплат»", status: "winner", metric: "3,1% CTR · В масштаб" },
      { title: "Видео-ответ на главный страх", status: "test", metric: "1,9% CTR" },
    ],
  },
];

export function MatrixVisualMap() {
  return (
    <div className="tactile-shadow overflow-hidden rounded-[24px] border border-[#E5E5EA] bg-white p-6 sm:p-9">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5EA] pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="text-[13px] font-medium text-[#6B6B70]">
            Наглядная схема первого спринта (через 48 часов после брифа)
          </div>
          <h3 className="mt-1 text-[21px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
            Как матрица 3×3 за один тест отсекает слабые догадки и находит связку-чемпиона
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[12px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF00] px-3 py-1 font-semibold text-[#1D1D1F]">
            <Sparkles className="h-3.5 w-3.5" />
            Масштабируем бюджет
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F2F5] px-3 py-1 text-[#636368]">
            Отключаем без слива
          </span>
        </div>
      </div>

      {/* Column Headers */}
      <div className="mt-6 hidden grid-cols-12 gap-3 text-[13px] font-medium text-[#6B6B70] lg:grid">
        <div className="col-span-3 pl-1">Болевой заход (что говорим)</div>
        <div className="col-span-3 rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-[#1D1D1F]">
          Формат А · Натив в ленте
        </div>
        <div className="col-span-3 rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-[#1D1D1F]">
          Формат Б · Твёрдый оффер с пруфом
        </div>
        <div className="col-span-3 rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-[#1D1D1F]">
          Формат В · Видео-хук (0–2 сек)
        </div>
      </div>

      {/* 3x3 Visual Rows */}
      <div className="mt-4 space-y-4">
        {ROWS.map((row) => (
          <div
            key={row.angleTitle}
            className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E5E5EA]/70 bg-[#FAFAFC] p-3.5 lg:grid-cols-12 lg:items-center lg:border-0 lg:bg-transparent lg:p-0"
          >
            {/* Row Label */}
            <div className="lg:col-span-3 lg:pr-3">
              <div className="text-[15px] font-semibold text-[#1D1D1F]">{row.angleTitle}</div>
              <div className="text-[12.5px] text-[#6B6B70]">{row.angleHint}</div>
            </div>

            {/* 3 Format Cells */}
            {row.cells.map((cell) => {
              const isWinner = cell.status === "winner";
              const isCut = cell.status === "cut";

              return (
                <div
                  key={cell.title}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition-all lg:col-span-3 ${
                    isWinner
                      ? "border-[#1D1D1F] bg-[#1D1D1F] text-white shadow-md"
                      : isCut
                        ? "border-[#E5E5EA] bg-[#F5F5F7]/70 text-[#6B6B70] opacity-75"
                        : "border-[#E5E5EA] bg-white text-[#1D1D1F]"
                  }`}
                >
                  <div className="text-[14px] leading-snug font-medium">{cell.title}</div>

                  <div className="mt-3 flex items-center justify-between gap-2 pt-1">
                    <span
                      className={`num-clean inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                        isWinner
                          ? "bg-[#C8FF00] text-[#1D1D1F]"
                          : isCut
                            ? "bg-[#E5E5EA] text-[#636368]"
                            : "bg-[#ECFCCB] text-[#3F6212]"
                      }`}
                    >
                      {isWinner ? (
                        <Check className="h-3 w-3" />
                      ) : isCut ? (
                        <X className="h-3 w-3" />
                      ) : null}
                      {cell.metric}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
