export function HeroStoryStage() {
  return (
    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* МЕХАНИКА 1: Быстрый старт без ТЗ */}
      <div className="tactile-shadow flex flex-col justify-between rounded-[22px] border border-[#E5E5EA] bg-white p-6">
        <div>
          <div className="text-[12.5px] font-medium text-[#6B6B70]">Старт без рутины</div>
          <div className="num-clean mt-2 text-[42px] leading-none font-bold tracking-[-0.04em] text-[#1D1D1F]">
            48 часов
          </div>
          <div className="mt-2 text-[15.5px] leading-snug font-semibold text-[#1D1D1F]">
            Первые 9 связок готовы к запуску
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-[12.5px] text-[#636368]">
          <span className="font-semibold text-[#1D1D1F]">15 мин звонок</span>
          <span>→</span>
          <span>0 страниц ТЗ от вас</span>
        </div>
      </div>

      {/* МЕХАНИКА 2: Тест смыслов вместо гадания */}
      <div className="tactile-shadow flex flex-col justify-between rounded-[22px] border border-black/6 bg-[#EAF5EC] p-6">
        <div>
          <div className="text-[12.5px] font-medium text-[#3F6212]">Поиск дешёвого клика</div>
          <div className="mt-3 space-y-2">
            <div className="relative overflow-hidden rounded-[10px] bg-white px-3 py-2">
              <div className="absolute inset-y-0 left-0 w-[78%] bg-[#C8FF00]" />
              <div className="relative flex items-center justify-between text-[13px] font-semibold text-[#1D1D1F]">
                <span>Точная боль</span>
                <span className="num-clean text-[15px] font-bold">3,2% CTR</span>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-[10px] bg-[#D8ECDC] px-3 py-2 text-[12.5px] text-[#526556]">
              <span>Общий баннер</span>
              <span className="num-clean">0,9% CTR</span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[13.5px] leading-snug font-medium text-[#1D1D1F]">
          Проверяем разные боли аудитории, а не перекрашиваем фон
        </p>
      </div>

      {/* МЕХАНИКА 3: Защита от выгорания */}
      <div className="tactile-shadow flex flex-col justify-between rounded-[22px] border border-black/6 bg-[#FBEFE3] p-6">
        <div>
          <div className="text-[12.5px] font-medium text-[#7C5836]">Анти-выгорание</div>
          <div className="num-clean mt-2 flex items-baseline gap-2">
            <span className="text-[42px] leading-none font-bold tracking-[-0.04em] text-[#1D1D1F]">
              24 ч
            </span>
            <span className="rounded-full bg-[#1D1D1F] px-2.5 py-0.5 text-[12px] font-semibold text-[#C8FF00]">
              +3 новых хука
            </span>
          </div>
          <div className="mt-2 text-[15.5px] leading-snug font-semibold text-[#1D1D1F]">
            Обновляем связку до просадки
          </div>
        </div>

        <p className="mt-5 text-[12.5px] leading-snug text-[#6B5642]">
          Растёт частота показов — быстро меняем заголовок и первые 2 секунды видео
        </p>
      </div>

      {/* МЕХАНИКА 4: Стыковка с посадкой */}
      <div className="tactile-shadow flex flex-col justify-between rounded-[22px] border border-black/8 bg-[#1D1D1F] p-6 text-white">
        <div>
          <div className="text-[12.5px] font-medium text-zinc-400">Конверсия после клика</div>
          <div className="num-clean mt-2 text-[38px] leading-none font-bold tracking-[-0.035em] text-[#C8FF00]">
            27–36 шт.
          </div>
          <div className="mt-2 text-[15.5px] leading-snug font-semibold text-white">
            Боевых связок за месяц + ремонт 1-го экрана
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 text-[12px] text-zinc-200">
          <span>Оффер в рекламе</span>
          <span className="font-bold text-[#C8FF00]">=</span>
          <span>Заголовок сайта</span>
        </div>
      </div>
    </div>
  );
}
