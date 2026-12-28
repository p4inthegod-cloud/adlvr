const SPECIMENS = [
  {
    src: "/specimens/avtopodbor-140-md.jpg",
    alt: "Рекламный макет автоподбора с показанием толщиномера 485 микрон",
    niche: "Автоподбор",
    caption: "Крупный экран прибора с цифрой сразу доказывает экспертизу без лишних слов.",
  },
  {
    src: "/specimens/audit-kvartiry-md.jpg",
    alt: "Рекламный макет юридической проверки квартиры",
    niche: "Недвижимость и право",
    caption: "Контрастный цвет и штамп «0 рисков» моментально выделяют оффер в шумной ленте.",
  },
  {
    src: "/specimens/remont-bez-doplat-md.jpg",
    alt: "Рекламный макет ремонта под ключ с фиксированной сметой",
    niche: "Ремонт под ключ",
    caption: "Закрываем главный страх клиента — рост сметы в процессе — прямо на первом экране.",
  },
  {
    src: "/specimens/dostavka-kitay-md.jpg",
    alt: "Рекламный макет логистики и белой доставки из Китая за 14 дней",
    niche: "B2B-логистика",
    caption: "Точный срок на физическом объекте цепляет взгляд предпринимателя за долю секунды.",
  },
];

export function CreativeSpecimens() {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {SPECIMENS.map((item) => (
        <article
          key={item.niche}
          className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0E]"
        >
          <div className="px-4 py-3 text-xs font-medium text-zinc-400">{item.niche}</div>

          <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-950">
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>

          <p className="p-4 text-sm leading-relaxed text-zinc-300">{item.caption}</p>
        </article>
      ))}
    </div>
  );
}
