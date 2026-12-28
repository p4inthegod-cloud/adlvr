import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CreativeSpecimens } from "@/components/CreativeSpecimens";
import { FaqAccordion } from "@/components/FaqAccordion";
import { getTelegramLink, TG_MESSAGES, WHATSAPP_URL } from "@/lib/contacts";

const MONTH_STEPS = [
  {
    num: "01",
    title: "Быстрый старт за 48 часов без ТЗ",
    text: "Проводим короткий 15-минутный бриф и аудит вашего рекламного кабинета. Уже через двое суток вы получаете первую боевую матрицу 3×3 (9 креативов: 3 угла боли × 3 формата).",
  },
  {
    num: "02",
    title: "Еженедельный выпуск новых гипотез (27–36 креативов за месяц)",
    text: "Собираем нативные форматы, твёрдые офферы с цифрами, кейсы и короткие видео-хуки. Каждая следующая пачка опирается на реальные данные открута прошлой недели, а не на догадки.",
  },
  {
    num: "03",
    title: "Быстрое обновление связок против выгорания",
    text: "Как только лучшая связка начинает проседать по частоте и дорожать в клике — за 24 часа меняем заголовки, первые 2 секунды и углы подачи без долгой перерисовки с нуля.",
  },
  {
    num: "04",
    title: "Аудит связки «Креатив → Посадка»",
    text: "Разбираем первый экран вашего сайта, квиза или Telegram-бота и даём точные правки заголовков и оффера, чтобы оплаченные клики превращались в заявки.",
  },
  {
    num: "05",
    title: "Еженедельная сверка цифр и план тестов для таргетолога",
    text: "Раз в неделю даём наглядный разбор и понятный протокол сплит-тестов: какие углы победили, что выключаем и что масштабируем дальше.",
  },
];

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-black text-white">
      <Navbar />

      <main>
        {/* =========================================================
            ЭКРАН 1: ПЕРВЫЙ ЭКРАН — СУТЬ И РЕЗУЛЬТАТ ЗА 3 СЕКУНДЫ
        ========================================================= */}
        <section className="relative overflow-hidden border-b border-white/[0.08] pt-32 pb-20 sm:pt-40 sm:pb-28">
          <div className="hero-ambient pointer-events-none absolute inset-0" />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-sm font-medium text-[#C8FF00]">
              Креативная стратегия для Meta, Telegram и РСЯ
            </p>

            <h1 className="mt-4 max-w-4xl text-4xl leading-[1.08] font-bold tracking-[-0.028em] text-balance text-white sm:text-6xl">
              Останавливаем выгорание рекламы и&nbsp;
              <span className="text-[#C8FF00]">снижаем цену заявки</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-[1.6] text-[#B8B8C2] sm:text-xl">
              Берём на&nbsp;себя смыслы, офферы и&nbsp;еженедельный выпуск рекламных связок
              без&nbsp;ТЗ и&nbsp;ручного контроля с&nbsp;вашей стороны. Первые 9&nbsp;креативов
              готовы к&nbsp;запуску уже через 48&nbsp;часов.
            </p>

            <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
              <a
                href={getTelegramLink(TG_MESSAGES.freeAudit)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lime inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base"
              >
                <span>Получить бесплатный разбор рекламы</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#process"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-7 py-4 text-base font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.06]"
              >
                Что входит в месяц работы
              </a>
            </div>

            {/* 3 Спокойных факта с воздухом */}
            <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
              <div>
                <div className="num-clean text-3xl font-bold tracking-[-0.02em] text-white">
                  15 минут
                </div>
                <p className="mt-1.5 text-base leading-relaxed text-[#B8B8C2]">
                  Короткий созвон на старте вместо длинных брифов и написания ТЗ.
                </p>
              </div>

              <div>
                <div className="num-clean text-3xl font-bold tracking-[-0.02em] text-[#C8FF00]">
                  48 часов
                </div>
                <p className="mt-1.5 text-base leading-relaxed text-[#B8B8C2]">
                  До выхода первой тестовой матрицы из 9 разных рекламных креативов.
                </p>
              </div>

              <div>
                <div className="num-clean text-3xl font-bold tracking-[-0.02em] text-white">
                  27–36 связок
                </div>
                <p className="mt-1.5 text-base leading-relaxed text-[#B8B8C2]">
                  Выпускаем и обновляем за 30 дней на основе реальных цифр открута.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            ЭКРАН 2: ПРОГРЕВ ЧЕРЕЗ БОЛЬ И ПОЗИЦИЮ (СВЕТЛЫЙ ЭКРАН)
        ========================================================= */}
        <section id="why" className="bg-[#F7F7F5] py-24 text-[#0A0A0C] sm:py-32">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-sm font-medium text-zinc-500">В чём корень проблемы</p>

            <h2 className="mt-3 max-w-3xl text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-balance text-[#0A0A0C] sm:text-5xl">
              Почему заявки дорожают, даже когда макеты выглядят «красиво»
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-[1.62] text-zinc-600">
              Через 5–7 дней открута аудитория перестаёт замечать примелькавшийся баннер:
              кликабельность падает, и&nbsp;рекламный аукцион начинает брать вдвое больше
              за&nbsp;каждый переход. Просто перекрасить фон здесь уже не&nbsp;помогает.
            </p>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {/* Карточка 1: Обычный подход */}
              <div className="rounded-3xl border border-black/10 bg-white p-8 sm:p-10">
                <p className="text-sm font-medium text-zinc-500">Обычный дизайн по ТЗ</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.015em] text-[#0A0A0C]">
                  Рисуют картинки, но ждут все смыслы от вас
                </h3>

                <ul className="mt-6 space-y-4 text-base leading-relaxed text-zinc-600">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                    <span>
                      Вы тратите своё время на придумывание заголовков, офферов и заданий дизайнеру
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                    <span>
                      В рекламу уходят 5 похожих макетов с одним и тем же нерабочим аргументом
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                    <span>
                      Пока неделю рисуют замену выгоревшей связке, бюджет сгорает на дорогих кликах
                    </span>
                  </li>
                </ul>
              </div>

              {/* Карточка 2: Подход ADLVR */}
              <div className="rounded-3xl bg-[#0A0A0C] p-8 text-white shadow-xl sm:p-10">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#C8FF00]" />
                  <p className="text-sm font-medium text-[#C8FF00]">Подход ADLVR</p>
                </div>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.015em] text-white">
                  Управляем связками от реальных цифр кабинета
                </h3>

                <ul className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300">
                  <li className="flex gap-3">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-[#C8FF00]" />
                    <span>
                      Сами изучаем ваш продукт, статистику открута и настоящие сомнения покупателей
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-[#C8FF00]" />
                    <span>
                      Каждую неделю тестируем разные углы боли и форматы, чтобы находить дешёвый лид
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-[#C8FF00]" />
                    <span>
                      Обновляем заголовки и первые секунды за 24 часа, не давая связке выгореть
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            ЭКРАН 3: МЕТОД МАТРИЦЫ 3×3 И НАГЛЯДНЫЕ ПРИМЕРЫ
        ========================================================= */}
        <section id="approach" className="border-b border-white/[0.08] bg-black py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-sm font-medium text-[#C8FF00]">Примеры и метод</p>

            <h2 className="mt-3 max-w-3xl text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-balance text-white sm:text-5xl">
              Начинаем с матрицы 3×3 — проверяем 9&nbsp;разных заходов за&nbsp;один тест
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-[1.62] text-[#B8B8C2]">
              Никто заранее не&nbsp;угадает связку-чемпиона в&nbsp;голове. Поэтому в&nbsp;первые
              48&nbsp;часов мы пересекаем три разных болевых смысла с&nbsp;тремя форматами подачи,
              чтобы сразу увидеть на&nbsp;цифрах, на&nbsp;что лучше реагирует ваша аудитория.
            </p>

            {/* 3 Простых столпа вместо сложной таблицы */}
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#0B0B0E] p-6">
                <div className="text-sm font-medium text-[#C8FF00]">3 угла боли</div>
                <h3 className="mt-2 text-lg font-semibold text-white">Разные мотивы к покупке</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B8C2]">
                  Проверяем страх потери денег, твёрдую рациональную выгоду в цифрах и снятие
                  главного недоверия к нише.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0B0B0E] p-6">
                <div className="text-sm font-medium text-[#C8FF00]">3 формата подачи</div>
                <h3 className="mt-2 text-lg font-semibold text-white">Пробитие слепоты в ленте</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B8C2]">
                  Сочетаем нативные макеты, контрастные офферы с фактом и короткие динамичные
                  видео-хуки.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0B0B0E] p-6">
                <div className="text-sm font-medium text-[#C8FF00]">Правило 0,3 секунды</div>
                <h3 className="mt-2 text-lg font-semibold text-white">Доказательство в кадре</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B8C2]">
                  Никаких пустых стоковых фото — один крупный предмет или цифра сразу подтверждают
                  обещание заголовка.
                </p>
              </div>
            </div>

            <CreativeSpecimens />
          </div>
        </section>

        {/* =========================================================
            ЭКРАН 4: ЧТО ВХОДИТ В 1 МЕСЯЦ РАБОТЫ (ЛИНЕЙНЫЙ ПРОГРЕВ)
        ========================================================= */}
        <section id="process" className="border-b border-white/[0.08] bg-[#060608] py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <p className="text-sm font-medium text-[#C8FF00]">30 дней комплексной работы</p>

            <h2 className="mt-3 max-w-3xl text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-balance text-white sm:text-5xl">
              Что входит в&nbsp;месяц сопровождения под&nbsp;ключ
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-[1.62] text-[#B8B8C2]">
              Вы уделяете 15&nbsp;минут на&nbsp;старте и&nbsp;раз в&nbsp;неделю смотрите короткую
              сводку по&nbsp;результатам тестов. Всю остальную работу мы забираем на&nbsp;себя.
            </p>

            <div className="mt-12 divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#0B0B0E] px-6 sm:px-10">
              {MONTH_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex flex-col gap-3 py-7 sm:flex-row sm:items-start sm:gap-8 sm:py-8"
                >
                  <span className="num-clean text-2xl font-bold text-[#C8FF00] sm:w-12 sm:pt-0.5">
                    {step.num}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold tracking-[-0.015em] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-base leading-[1.6] text-[#B8B8C2]">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            ЭКРАН 5: УСЛОВИЯ, БЕЗОПАСНЫЙ ВХОД 50/50 И ГАРАНТИЯ
        ========================================================= */}
        <section id="pricing" className="border-b border-white/[0.08] bg-black py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-sm font-medium text-[#C8FF00]">Условия и гарантия</p>

            <h2 className="mt-3 max-w-3xl text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-balance text-white sm:text-5xl">
              Прозрачные форматы старта без&nbsp;риска вслепую
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-[1.62] text-[#B8B8C2]">
              Одновременно ведём не&nbsp;более 4&nbsp;проектов, чтобы лично погружаться
              в&nbsp;цифры каждого кабинета без&nbsp;передачи на&nbsp;поток младшим дизайнерам.
            </p>

            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              {/* Главный формат: 1 месяц */}
              <div className="flex flex-col justify-between rounded-3xl border border-[#C8FF00]/40 bg-[#0B0B0E] p-8 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#C8FF00] px-3.5 py-1 text-xs font-semibold text-black">
                      Основной формат · 30 дней
                    </span>
                    <span className="text-sm font-medium text-[#C8FF00]">
                      Свободно 2 из 4 мест
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                    Креативная стратегия и&nbsp;сопровождение трафика под&nbsp;ключ
                  </h3>

                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="num-clean text-4xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
                      150 000 ₽
                    </span>
                    <span className="text-base text-zinc-400">за месяц работы</span>
                  </div>

                  {/* Спокойный блок 50/50 */}
                  <div className="mt-6 rounded-2xl border border-white/10 bg-black/60 p-5">
                    <div className="text-sm font-semibold text-[#C8FF00]">
                      Безопасный старт 50 / 50 для новых клиентов
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#B8B8C2]">
                      Оплату можно разделить на два этапа по{" "}
                      <span className="font-medium text-white">75 000 ₽</span>. Вторую часть вы
                      вносите только на 14-й день — когда уже увидели скорость работы, первые
                      связки и реальные цифры открута в кабинете.
                    </p>
                  </div>

                  <ul className="mt-7 space-y-3.5 text-base text-zinc-200">
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-[#C8FF00]" />
                      <span>Первая матрица 3×3 через 48 часов, всего до 36 связок за месяц</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-[#C8FF00]" />
                      <span>Оперативное обновление выгорающих креативов за 24 часа</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-[#C8FF00]" />
                      <span>
                        Точные правки первого экрана вашей посадки и готовый план тестов для
                        таргетолога
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-[#C8FF00]" />
                      <span>Все найденные рабочие связки и исходники остаются у вас</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={getTelegramLink(TG_MESSAGES.retainerSplit)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lime inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-4 text-base"
                  >
                    <span>Обсудить старт (150к или 50/50)</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Второй формат: Тестовый спринт */}
              <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0B0B0E] p-8 sm:p-10 lg:col-span-5">
                <div>
                  <span className="inline-block rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium text-zinc-300">
                    Точка входа · 48 часов
                  </span>

                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] text-white">
                    Тестовый спринт «Матрица 3×3»
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2.5">
                    <span className="num-clean text-4xl font-bold tracking-[-0.025em] text-white">
                      49 000 ₽
                    </span>
                    <span className="text-sm text-zinc-400">разовый запуск</span>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-[#B8B8C2]">
                    Подойдёт, если вы хотите сначала проверить нашу скорость и&nbsp;силу гипотез
                    на&nbsp;одном боевом запуске.
                  </p>

                  <ul className="mt-6 space-y-3 text-base text-zinc-300">
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-white" />
                      <span>15-минутный бриф и разбор рекламного кабинета</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-white" />
                      <span>9 готовых креативов (3 угла боли × 3 формата) за 48 часов</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-white" />
                      <span>Рекомендации по первому экрану посадки и план теста</span>
                    </li>
                  </ul>

                  <p className="mt-6 rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-[#B8B8C2]">
                    Если в течение 7 дней после спринта вы переходите на месячное сопровождение —
                    все <span className="font-medium text-white">49 000 ₽</span> полностью
                    зачитываются в его стоимость.
                  </p>
                </div>

                <a
                  href={getTelegramLink(TG_MESSAGES.sprint48h)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-base font-semibold text-black transition-colors hover:bg-zinc-200"
                >
                  <span>Запустить тестовый спринт</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Спокойная и сильная гарантия */}
            <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-white/12 bg-[#0B0B0E] p-7 sm:flex-row sm:items-center sm:gap-6 sm:p-9">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#C8FF00]/15 text-[#C8FF00]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  Гарантия на первый тест: не пробили ваш лучший CTR — пересобираем матрицу за свой
                  счёт
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#B8B8C2]">
                  Если при запуске по нашему плану теста ни один из 9 стартовых креативов не
                  обгонит ваше лучшее текущее объявление по кликабельности, мы бесплатно выпустим
                  вторую матрицу 3×3 с новыми углами боли.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            ЭКРАН 6: КОРОТКИЙ FAQ + ЛЁГКИЙ ПЕРВЫЙ ШАГ ЗА 24 ЧАСА
        ========================================================= */}
        <section id="faq" className="bg-[#060608] py-24 sm:py-32">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <p className="text-sm font-medium text-[#C8FF00]">Ответы на частые вопросы</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Коротко о главном перед стартом
            </h2>

            <div className="mt-10">
              <FaqAccordion />
            </div>

            {/* Финальный блок лёгкого входа */}
            <div className="mt-16 rounded-3xl border border-white/12 bg-black p-8 text-center sm:p-14">
              <p className="text-sm font-medium text-[#C8FF00]">Бесплатный разбор за 24 часа</p>

              <h2 className="mx-auto mt-3 max-w-2xl text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-balance text-white sm:text-4xl">
                Пришлите 2–3 ваших креатива — покажем, где теряются заявки
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-base leading-[1.6] text-[#B8B8C2] sm:text-lg">
                Разберём текущую рекламу и&nbsp;первый экран вашей посадки, после чего предложим
                3&nbsp;свежих угла для нового теста. Спокойно и&nbsp;без навязчивых продаж.
              </p>

              <div className="mt-8 flex justify-center">
                <a
                  href={getTelegramLink(TG_MESSAGES.freeAudit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lime inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base"
                >
                  <span>Написать в Telegram</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-5 text-sm text-zinc-500">
                Нет Telegram?{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#C8FF00]"
                >
                  Написать в WhatsApp
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          ЛАКОНИЧНЫЙ ФУТЕР
      ========================================================= */}
      <footer className="border-t border-white/[0.08] bg-black py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="flex items-center gap-1 text-lg font-bold tracking-[-0.03em] text-white">
              <span>ADLVR</span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C8FF00]" />
            </div>
            <p className="mt-1 text-sm text-zinc-500">
              Креативная стратегия и рекламные связки для Meta, Telegram и РСЯ
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-400">
            <a href="#why" className="transition-colors hover:text-white">
              Позиция
            </a>
            <a href="#approach" className="transition-colors hover:text-white">
              Примеры
            </a>
            <a href="#process" className="transition-colors hover:text-white">
              Что входит
            </a>
            <a href="#pricing" className="transition-colors hover:text-white">
              Условия
            </a>
            <a
              href={getTelegramLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#C8FF00] transition-opacity hover:opacity-80"
            >
              Telegram @d4nelss
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
