const SPECIMENS = [
  {
    src: "/specimens/avtopodbor-140-md.jpg",
    alt: "Не купи битую под видом идеала — рекламный макет автоподбора",
    niche: "Автоподбор",
    lever: "Прибор 485 µm в кадре",
    caption: "Крупный экран толщиномера мгновенно доказывает экспертизу без лишних слов.",
  },
  {
    src: "/specimens/audit-kvartiry-md.jpg",
    alt: "Не потеряйте квартиру из-за чужих долгов — макет проверки недвижимости",
    niche: "Недвижимость и право",
    lever: "Штамп «0 рисков»",
    caption: "Плотный цвет и штамп на папке моментально выделяют оффер в шумной ленте.",
  },
  {
    src: "/specimens/vetklinika-15min-md.jpg",
    alt: "Ветклиника результат анализов за 15 минут на месте — рекламный макет",
    niche: "Медицина и клиники",
    lever: "Табло «15 мин»",
    caption: "Светлая подача и точное время готовности снимают главную тревогу владельца.",
  },
  {
    src: "/specimens/dostavka-kitay-md.jpg",
    alt: "Белая доставка из Китая за 14 дней — рекламный макет логистики",
    niche: "B2B-логистика",
    lever: "Пломба «14 дней»",
    caption: "Конкретный срок и «белые документы» отсекают нецелевые клики ещё до перехода.",
  },
];

export function CreativeSpecimens() {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {SPECIMENS.map((item) => (
        <article key={item.niche} className="group flex flex-col">
          <div className="tactile-shadow overflow-hidden rounded-[20px] border border-black/6 bg-[#F5F5F7]">
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          <div className="mt-3.5 px-0.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[15px] font-semibold text-[#1D1D1F]">{item.niche}</span>
              <span className="rounded-full bg-[#F2F2F5] px-2.5 py-0.5 text-[11.5px] font-medium text-[#636368]">
                {item.lever}
              </span>
            </div>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#636368]">{item.caption}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
