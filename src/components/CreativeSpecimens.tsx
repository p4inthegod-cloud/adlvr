import { Eye } from "lucide-react";

const SPECIMENS = [
  {
    src: "/specimens/avtopodbor-140-md.jpg",
    alt: "Рекламный креатив автоподбора: прибор 485 микрон шпаклёвка",
    code: "СПЕЦИМЕН 01 // УГОЛ ЦЕНЫ ОШИБКИ",
    niche: "Автоподбор · Meta / РСЯ",
    painAngle: "Страх купить битую машину под видом идеала",
    proof03s: "Экран толщиномера «485 µm · ШПАКЛЁВКА» крупным планом",
    layoutType: "Верхний хедер + инструментальный пруф",
  },
  {
    src: "/specimens/audit-kvartiry-md.jpg",
    alt: "Рекламный креатив юридической проверки квартиры: штамп 0 рисков",
    code: "СПЕЦИМЕН 02 // ЖЁСТКИЙ ФИЛЬТР РИСКА",
    niche: "Недвижимость и право · Москва",
    painAngle: "Риск потери квартиры из-за скрытых долгов продавца",
    proof03s: "Досье проверки со штампом «0 РИСКОВ» + гео-фильтр в шапке",
    layoutType: "Контрастный цветовой блок (Pattern Interrupt)",
  },
  {
    src: "/specimens/remont-bez-doplat-md.jpg",
    alt: "Рекламный креатив ремонта под ключ: смета со штампом 0 рублей доплат",
    code: "СПЕЦИМЕН 03 // СНЯТИЕ СКЕПСИСА",
    niche: "Ремонт высокого чека · СНГ",
    painAngle: "Раздувание сметы в 1.5–2 раза после начала работ",
    proof03s: "Договор со штампом «0 ₽ ДОПЛАТ» + физические образцы камня",
    layoutType: "Тёмный премиум + документ-доказательство",
  },
  {
    src: "/specimens/dostavka-kitay-md.jpg",
    alt: "Рекламный креатив B2B карго из Китая: замок контейнера 14 дней",
    code: "СПЕЦИМЕН 04 // ТВЁРДЫЙ SLA СРОКА",
    niche: "B2B Логистика · Telegram / РСЯ",
    painAngle: "Задержки товара на таможне и серое оформление без документов",
    proof03s: "Пломба-замок контейнера с крупным маркером «14 ДНЕЙ»",
    layoutType: "Нижний типографический блок + макро-объект",
  },
];

export function CreativeSpecimens() {
  return (
    <div className="mt-12 space-y-5">
      <div className="flex flex-col justify-between gap-3 border-t border-white/10 pt-10 sm:flex-row sm:items-end">
        <div>
          <div className="font-mono-tech text-xs tracking-wider text-[#C8FF00] uppercase">
            ПРАВИЛО 0.3 СЕКУНДЫ · 1 БОЛЬ → 1 ФИЗИЧЕСКОЕ ДОКАЗАТЕЛЬСТВО
          </div>
          <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
            Анатомия боевых макетов: ротация композиций вместо клонирования шаблона
          </h3>
        </div>
        <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-zinc-400">
          <Eye className="h-3.5 w-3.5 text-[#C8FF00]" />
          <span>Наведите на карточку, чтобы увидеть исходный цвет в ленте</span>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SPECIMENS.map((item) => (
          <article
            key={item.code}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#09090C] transition-colors hover:border-[#C8FF00]/50"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-black/60 px-3.5 py-2">
              <span className="font-mono-tech text-[10px] font-semibold text-[#C8FF00]">
                {item.niche}
              </span>
              <span className="font-mono-tech text-[10px] text-zinc-500">4:5</span>
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-950">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover grayscale contrast-110 transition-all duration-500 group-hover:scale-[1.02] group-hover:grayscale-0 group-hover:contrast-100"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
              <div>
                <div className="font-mono-tech text-[10px] tracking-wider text-zinc-500">
                  {item.code}
                </div>
                <p className="mt-1 text-xs leading-snug font-semibold text-white">
                  {item.painAngle}
                </p>
              </div>
              <div className="space-y-1.5 border-t border-white/10 pt-2.5 text-[11px]">
                <div className="text-zinc-300">
                  <span className="font-mono-tech text-[#C8FF00]">ПРУФ: </span>
                  {item.proof03s}
                </div>
                <div className="text-zinc-500">
                  <span className="font-mono-tech text-zinc-400">СХЕМА: </span>
                  {item.layoutType}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
