import { Link2, Play } from "lucide-react";

export function HeroStoryStage() {
  return (
    <div className="mt-14">
      <p className="text-center text-[13px] font-medium text-[#6B6B70]">
        Механики, которые мы запускаем для клиентов каждую неделю, и что они дают в цифрах
      </p>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:items-start">
        {/* CARD 1: Poll / CTR Jump Sticker over Warm Stone Studio Canvas */}
        <div className="flex flex-col">
          <div
            className="tactile-shadow relative flex aspect-[9/14.5] flex-col justify-between overflow-hidden rounded-[22px] border border-black/6 p-3.5"
            style={{
              background:
                "radial-gradient(120% 90% at 80% 15%, #ECECE8 0%, #D4D4CE 52%, #B9B9B2 100%)",
            }}
          >
            {/* Subtle architectural light beam */}
            <div
              className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full opacity-55 blur-2xl"
              style={{ background: "#FFFFFF" }}
            />

            {/* Top Story Chrome */}
            <div className="relative space-y-2.5">
              <div className="grid grid-cols-3 gap-1">
                <span className="h-[2.5px] rounded-full bg-white" />
                <span className="h-[2.5px] rounded-full bg-white/45" />
                <span className="h-[2.5px] rounded-full bg-white/45" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full border border-black/10 bg-[#EAF5EC]" />
                <span className="text-[12.5px] font-semibold text-[#1D1D1F]">avtopodbor.msk</span>
              </div>
            </div>

            {/* Tactile Mint Poll Sticker */}
            <div className="relative rounded-[18px] bg-[#EAF5EC] p-3.5 text-[#1D1D1F] shadow-[0_16px_32px_-16px_rgba(0,0,0,0.22)]">
              <div className="text-[13.5px] leading-snug font-semibold">
                Какой угол дал дешёвый лид?
              </div>
              <div className="mt-2.5 space-y-1.5 text-[11.5px]">
                <div className="relative overflow-hidden rounded-[10px] bg-white/80 px-2.5 py-2">
                  <div className="absolute inset-y-0 left-0 w-[74%] bg-[#C8FF00]" />
                  <div className="relative flex items-center justify-between gap-1 font-semibold whitespace-nowrap">
                    <span>Прибор 485</span>
                    <span className="num-clean">3,4% CTR</span>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-[10px] bg-[#D8ECDC] px-2.5 py-2 text-[#4B5563]">
                  <div className="relative flex items-center justify-between gap-1 whitespace-nowrap">
                    <span>Старый фон</span>
                    <span className="num-clean">1,1% CTR</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 px-1">
            <div className="num-clean text-[14px] font-semibold text-[#1D1D1F]">
              −42% цена заявки
            </div>
            <div className="text-[13px] text-[#6B6B70]">Угол цены ошибки в первые 0,3 сек</div>
          </div>
        </div>

        {/* CARD 2: Matrix 3x3 Sticker over Golden Sunlit Studio Canvas (staggered down) */}
        <div className="flex flex-col lg:translate-y-7">
          <div
            className="tactile-shadow relative flex aspect-[9/14.5] flex-col justify-between overflow-hidden rounded-[22px] border border-black/6 p-3.5"
            style={{
              background:
                "linear-gradient(155deg, #D8A868 0%, #B8833E 48%, #7C5321 100%)",
            }}
          >
            <div
              className="pointer-events-none absolute top-8 -left-8 h-40 w-52 rotate-12 opacity-30 blur-xl"
              style={{ background: "#FFF3D6" }}
            />

            <div className="relative space-y-2.5">
              <div className="grid grid-cols-3 gap-1">
                <span className="h-[2.5px] rounded-full bg-white" />
                <span className="h-[2.5px] rounded-full bg-white" />
                <span className="h-[2.5px] rounded-full bg-white/40" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full bg-[#EFEAFE]" />
                <span className="text-[12.5px] font-semibold text-white">realty.audit</span>
              </div>
            </div>

            {/* Lavender Tactile Matrix Sticker */}
            <div className="relative rounded-[18px] bg-[#EFEAFE] p-3.5 text-[#1D1D1F] shadow-[0_16px_32px_-16px_rgba(0,0,0,0.28)]">
              <div className="text-[13.5px] leading-snug font-semibold">
                Матрица 3×3 за 48 часов
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-1">
                {["Боль", "Цифра", "Страх", "Натив", "Пруф", "Видео", "Кейс", "Сравн.", "Лидер ✓"].map(
                  (tag, i) => (
                    <span
                      key={tag}
                      className={`rounded-[7px] py-1 text-center text-[10.5px] font-medium ${
                        i === 8
                          ? "bg-[#1D1D1F] font-semibold text-[#C8FF00]"
                          : "bg-[#E3DBF9] text-[#4C1D95]"
                      }`}
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="mt-3 px-1">
            <div className="text-[14px] font-semibold text-[#1D1D1F]">
              Лидер с первого запуска
            </div>
            <div className="text-[13px] text-[#6B6B70]">9 разных гипотез без вашего ТЗ</div>
          </div>
        </div>

        {/* CARD 3: Countdown / Anti-Fatigue 24h Sticker over Warm Architectural Slate (staggered up) */}
        <div className="flex flex-col lg:-translate-y-2">
          <div
            className="tactile-shadow relative flex aspect-[9/14.5] flex-col justify-between overflow-hidden rounded-[22px] border border-black/6 p-3.5"
            style={{
              background:
                "radial-gradient(120% 100% at 20% 10%, #524B44 0%, #332E2A 55%, #1E1B18 100%)",
            }}
          >
            <div className="relative space-y-2.5">
              <div className="grid grid-cols-3 gap-1">
                <span className="h-[2.5px] rounded-full bg-white" />
                <span className="h-[2.5px] rounded-full bg-white/35" />
                <span className="h-[2.5px] rounded-full bg-white/35" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full bg-[#FBEFE3]" />
                <span className="text-[12.5px] font-semibold text-white">remont.dogovor</span>
              </div>
            </div>

            {/* Countdown Sticker */}
            <div className="relative rounded-[18px] bg-[#FBEFE3] p-3.5 text-[#1D1D1F] shadow-[0_16px_32px_-16px_rgba(0,0,0,0.32)]">
              <div className="text-[13.5px] leading-snug font-semibold">
                Замена хука до выгорания
              </div>
              <div className="num-clean mt-2.5 grid grid-cols-3 gap-1.5 text-center">
                <div className="rounded-[10px] bg-[#F4DEC9] py-2">
                  <div className="text-[16px] leading-none font-bold">2,7</div>
                  <div className="mt-1 text-[10px] text-[#6B6B70]">частота</div>
                </div>
                <div className="rounded-[10px] bg-[#F4DEC9] py-2">
                  <div className="text-[16px] leading-none font-bold">24</div>
                  <div className="mt-1 text-[10px] text-[#6B6B70]">часа</div>
                </div>
                <div className="rounded-[10px] bg-[#1D1D1F] py-2 text-[#C8FF00]">
                  <div className="text-[16px] leading-none font-bold">+3</div>
                  <div className="mt-1 text-[10px] text-zinc-300">хука</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 px-1">
            <div className="text-[14px] font-semibold text-[#1D1D1F]">
              Защита от усталости ленты
            </div>
            <div className="text-[13px] text-[#6B6B70]">Обновляем шапку без перерисовки с нуля</div>
          </div>
        </div>

        {/* CARD 4: Slider / Creative-to-Landing Match Sticker over Soft Daylight Ceramic (staggered down) */}
        <div className="flex flex-col lg:translate-y-5">
          <div
            className="tactile-shadow relative flex aspect-[9/14.5] flex-col justify-between overflow-hidden rounded-[22px] border border-black/6 p-3.5"
            style={{
              background:
                "linear-gradient(165deg, #E2DFD7 0%, #C8C3B8 52%, #A59F94 100%)",
            }}
          >
            <div className="relative space-y-2.5">
              <div className="grid grid-cols-3 gap-1">
                <span className="h-[2.5px] rounded-full bg-white" />
                <span className="h-[2.5px] rounded-full bg-white" />
                <span className="h-[2.5px] rounded-full bg-white" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full border border-black/10 bg-[#FCEBF1]" />
                <span className="text-[12.5px] font-semibold text-[#1D1D1F]">cargo.china</span>
              </div>
            </div>

            {/* Tactile Slider Sticker */}
            <div className="relative rounded-[18px] bg-[#FCEBF1] p-3.5 text-[#1D1D1F] shadow-[0_16px_32px_-16px_rgba(0,0,0,0.22)]">
              <div className="flex items-center justify-between text-[13px] font-semibold">
                <span>Стыковка с посадкой</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10.5px] text-[#1D1D1F]">
                  <Link2 className="h-3 w-3" />1 экран
                </span>
              </div>
              <div className="mt-3.5 flex items-center">
                <div className="relative h-2 flex-1 rounded-full bg-black/12">
                  <div className="h-2 w-[84%] rounded-full bg-[#1D1D1F]" />
                  <span className="absolute top-1/2 left-[82%] h-4.5 w-4.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#1D1D1F] bg-[#C8FF00] shadow" />
                </div>
              </div>
              <div className="mt-2.5 text-[11.5px] text-[#52525B]">
                Оффер в рекламе = заголовок сайта
              </div>
            </div>
          </div>

          <div className="mt-3 px-1">
            <div className="num-clean text-[14px] font-semibold text-[#1D1D1F]">
              +68% конверсия в заявку
            </div>
            <div className="text-[13px] text-[#6B6B70]">Точечные правки сайта, квиза или бота</div>
          </div>
        </div>

        {/* CARD 5: Video-Hook 0-2s Editorial Card */}
        <div className="flex flex-col sm:col-span-2 md:col-span-1 lg:translate-y-1">
          <div className="tactile-shadow relative flex aspect-[9/14.5] flex-col justify-between overflow-hidden rounded-[22px] border border-black/8 bg-[#18181B] p-3.5 text-white">
            {/* Top Story Chrome */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-1">
                <span className="h-[2.5px] rounded-full bg-[#C8FF00]" />
                <span className="h-[2.5px] rounded-full bg-white/30" />
                <span className="h-[2.5px] rounded-full bg-white/30" />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C8FF00] text-[#1D1D1F]">
                    <Play className="h-2.5 w-2.5 fill-current" />
                  </span>
                  <span className="text-[12.5px] font-semibold">video.hooks</span>
                </div>
                <span className="num-clean rounded-full bg-white/12 px-2 py-0.5 text-[10.5px]">
                  0:00–0:02
                </span>
              </div>
            </div>

            {/* Bottom Lime Sticker */}
            <div className="rounded-[18px] bg-[#ECFCCB] p-3.5 text-[#1D1D1F] shadow-lg">
              <div className="inline-block rounded-md bg-[#1D1D1F] px-2 py-0.5 text-[10px] font-semibold text-[#C8FF00]">
                ПЕРВЫЕ 2 СЕКУНДЫ
              </div>
              <div className="mt-2 text-[13px] leading-snug font-semibold text-[#1D1D1F]">
                Короткие видео-хуки + статика + натив
              </div>
              <div className="mt-1 text-[11.5px] text-[#3F6212]">
                Обновляем по данным открута
              </div>
            </div>
          </div>

          <div className="mt-3 px-1">
            <div className="num-clean text-[14px] font-semibold text-[#1D1D1F]">
              27–36 боевых связок
            </div>
            <div className="text-[13px] text-[#6B6B70]">Ежемесячный объём под Meta, TG и РСЯ</div>
          </div>
        </div>
      </div>
    </div>
  );
}
