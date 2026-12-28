import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Gift,
  ShieldCheck,
  X,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HeroStoryStage } from "@/components/HeroStoryStage";
import { MatrixVisualMap } from "@/components/MatrixVisualMap";
import { CreativeSpecimens } from "@/components/CreativeSpecimens";
import { CopyDiffShowcase } from "@/components/CopyDiffShowcase";
import { FatigueCalculator } from "@/components/FatigueCalculator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { getTelegramLink, TG_MESSAGES, WHATSAPP_URL } from "@/lib/contacts";

const SYMPTOM_CARDS = [
  {
    symptomTag: "Проблема 1 · Ручное ТЗ",
    clientPain:
      "«Дизайнер просит от меня готовый текст и референсы, а потом рисует 5 одинаковых картинок на разных фонах»",
    adlvrFix:
      "Проводим 15-минутный голосовой бриф, сами изучаем кабинет и боли клиентов — через 48 часов выдаём 9 разных гипотез.",
  },
  {
    symptomTag: "Проблема 2 · Выгорание за неделю",
    clientPain:
      "«Связка давала дешёвые лиды 6 дней, потом частота выросла до 3, и заявка резко подорожала вдвое»",
    adlvrFix:
      "Не ждём неделю перерисовки с нуля: за 24 часа меняем верхний заголовок и первые 2 секунды видео, возвращая дешёвый клик.",
  },
  {
    symptomTag: "Проблема 3 · Разрыв с посадкой",
    clientPain:
      "«Таргетолог привёл дешёвые клики, но люди заходят на первый экран сайта или бота и уходят без заявки»",
    adlvrFix:
      "Проверяем путь после клика и даём готовый текст первого экрана посадки, чтобы он точно продолжал обещание рекламы.",
  },
];

const BONUSES = [
  {
    tag: "Бонус 1 · Внедрение за 20 минут",
    title: "Готовый текст первого экрана сайта, квиза или бота",
    text: "Готовые формулировки заголовка, буллитов и кнопки, состыкованные с углами рекламы, чтобы клики не сливались.",
    separateValue: "Отдельно: 35 000 ₽",
  },
  {
    tag: "Бонус 2 · Защита бюджета",
    title: "Одностраничный регламент сплит-тестов для таргетолога",
    text: "Понятные правила запуска матрицы 3×3: лимиты на тест, порог отключения слабых связок и порядок масштабирования.",
    separateValue: "Отдельно: 25 000 ₽",
  },
  {
    tag: "Бонус 3 · Актив вашей команды",
    title: "База рабочих углов проекта и все модульные исходники",
    text: "Все протестированные смыслы, заголовки и шаблоны остаются у вашего бизнеса навсегда без скрытых ограничений.",
    separateValue: "Отдельно: 40 000 ₽",
  },
];

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-white text-[#1D1D1F]">
      <Navbar />

      <main>
        {/* =========================================================
            SECTION 1: STUCKON-STYLE CENTERED HERO + 5 STORY CARDS
        ========================================================= */}
        <section className="relative overflow-hidden border-b border-[#E5E5EA] pt-14 pb-20 sm:pt-20 sm:pb-28">
          <div className="hero-stripes pointer-events-none absolute inset-0" />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-[38px] leading-[1.04] font-semibold tracking-[-0.04em] text-balance text-[#1D1D1F] sm:text-[58px] lg:text-[72px]">
                Реклама, которая приносит заявки, а&nbsp;не{" "}
                <span
                  aria-hidden="true"
                  className="pill-shadow animate-bob mx-1 inline-flex items-center rounded-full border border-black/6 bg-white px-3.5 py-2 align-middle sm:px-5 sm:py-2.5"
                >
                  <span className="relative flex h-1.5 w-14 items-center rounded-full bg-[#E3E3E8] sm:w-20">
                    <span className="h-1.5 w-[72%] rounded-full bg-[#1D1D1F]" />
                    <span className="absolute left-[68%] h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#1D1D1F] bg-[#C8FF00] shadow-sm sm:h-5 sm:w-5" />
                  </span>
                </span>{" "}
                <span className="inline-block rounded-[18px] bg-[#C8FF00] px-3.5 py-0.5 text-[#1D1D1F]">
                  выгорает.
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-[1.52] text-[#636368] sm:text-[19px]">
                Ведём креативную стратегию и&nbsp;каждую неделю выпускаем рабочие связки для Meta,
                Telegram и&nbsp;РСЯ. Без ваших ТЗ и&nbsp;ручного контроля — первые 9&nbsp;креативов
                готовы к&nbsp;запуску через 48&nbsp;часов.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
                <a
                  href="#pricing"
                  className="btn-dark-pill inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[16px]"
                >
                  Посмотреть условия
                </a>

                <a
                  href={getTelegramLink(TG_MESSAGES.freeAudit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[16px] font-medium text-[#1D1D1F] underline decoration-[#1D1D1F]/30 underline-offset-4 transition-colors hover:decoration-[#1D1D1F]"
                >
                  <span>Бесплатный разбор за 24ч</span>
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* 5 Staggered Visual Mechanism Story Cards */}
            <HeroStoryStage />
          </div>
        </section>

        {/* =========================================================
            SECTION 2: TWO-TONE STATEMENT + SYMPTOM-TO-FIX CARDS
        ========================================================= */}
        <section className="border-b border-[#E5E5EA] bg-[#F5F5F7] py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="max-w-4xl text-[32px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[46px] lg:text-[52px]">
              <span className="text-[#1D1D1F]">Мы не рисуем «баннеры по&nbsp;ТЗ».</span>{" "}
              <span className="text-[#636368]">
                Мы находим, где ваш трафик теряет деньги, и&nbsp;чиним связку целиком.
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-[17px] leading-[1.55] text-[#636368]">
              Когда заявка дорожает, перекрашивать фон бесполезно. Вот три реальных узла, которые мы
              закрываем за&nbsp;вас каждый месяц:
            </p>

            {/* 3 Stuckon-style Comment-to-Reply Diagnostic Cards */}
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {SYMPTOM_CARDS.map((card) => (
                <div
                  key={card.symptomTag}
                  className="flex flex-col justify-between rounded-[22px] border border-[#E5E5EA] bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F2F2F5] px-3 py-1 text-[12px] font-medium text-[#636368]">
                        {card.symptomTag}
                      </span>
                      <span className="text-[12px] text-[#6B6B70]">Типичный слив</span>
                    </div>

                    <p className="mt-4 text-[15px] leading-relaxed text-[#636368]">
                      {card.clientPain}
                    </p>
                  </div>

                  {/* Indented ADLVR Reply Bubble */}
                  <div className="mt-5 rounded-2xl border-l-4 border-[#1D1D1F] bg-[#F5F5F7] p-4">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF00] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D1D1F]">
                      Решение ADLVR
                    </div>
                    <p className="mt-2 text-[14.5px] leading-snug font-medium text-[#1D1D1F]">
                      {card.adlvrFix}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 3: VISUAL 3x3 MATRIX MAP + 4 FRESH SPECIMENS
        ========================================================= */}
        <section id="work" className="border-b border-[#E5E5EA] bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="max-w-3xl text-[32px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[46px] lg:text-[52px]">
                <span className="text-[#1D1D1F]">Сначала матрица 3×3 — потом масштаб.</span>{" "}
                <span className="text-[#636368]">
                  Девять разных заходов за&nbsp;48&nbsp;часов вместо гадания.
                </span>
              </h2>

              <a
                href={getTelegramLink(TG_MESSAGES.freeAudit)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-[16px] font-medium text-[#1D1D1F] underline decoration-[#1D1D1F]/30 underline-offset-4"
              >
                <span>Запросить углы под вашу нишу</span>
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10">
              <MatrixVisualMap />
            </div>

            <CreativeSpecimens />
          </div>
        </section>

        {/* =========================================================
            SECTION 4: STUCKON-STYLE BEFORE/AFTER COPY DIFF EDITOR
        ========================================================= */}
        <section id="editor" className="border-b border-[#E5E5EA] bg-[#F5F5F7] py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="max-w-4xl text-[32px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[46px] lg:text-[52px]">
              <span className="text-[#1D1D1F]">
                Каждый макет и&nbsp;первый экран — как заголовок.
              </span>{" "}
              <span className="text-[#636368]">
                Переключите нишу и&nbsp;посмотрите, как общая вода превращается в&nbsp;заявки.
              </span>
            </h2>

            <div className="mt-10">
              <CopyDiffShowcase />
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 5: A MONTH WITH ADLVR (TOP-RULED 2x2 + VISUALS + BONUSES)
        ========================================================= */}
        <section id="month" className="border-b border-[#E5E5EA] bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="max-w-4xl text-[32px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[46px] lg:text-[52px]">
              <span className="text-[#1D1D1F]">Месяц работы с&nbsp;ADLVR.</span>{" "}
              <span className="text-[#636368]">
                Понятный ритм из&nbsp;четырёх недель — всего 15&nbsp;минут вашего участия
                на&nbsp;старте.
              </span>
            </h2>

            {/* Stuckon Top-Ruled 2x2 Grid with Mini-UI Visual Digestion Cards */}
            <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {/* WEEK 1 */}
              <div className="border-t-2 border-[#1D1D1F] pt-5">
                <div className="text-[13px] font-medium text-[#6B6B70]">
                  Неделя 1 · Часы 0–48
                </div>
                <h3 className="mt-1.5 text-[24px] font-medium tracking-[-0.02em] text-[#1D1D1F]">
                  Бриф на 15 минут и запуск матрицы 3×3
                </h3>
                <p className="mt-2 text-[16px] leading-[1.55] text-[#636368]">
                  Разбираем ваш кабинет и первый экран посадки. Через 48 часов отдаём первые 9
                  боевых креативов (3 угла боли × 3 формата) и регламент залива.
                </p>

                {/* Visual Aid 1 */}
                <div className="mt-5 rounded-[18px] border border-[#E5E5EA] bg-[#F5F5F7] p-5">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="font-semibold text-[#1D1D1F]">Путь до первого теста</span>
                    <span className="num-clean rounded-full bg-[#C8FF00] px-2.5 py-0.5 text-[12px] font-semibold text-[#1D1D1F]">
                      48 часов
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-[12px]">
                    <div className="rounded-xl bg-white p-3">
                      <div className="text-[#6B6B70]">От вас</div>
                      <div className="mt-0.5 font-semibold text-[#1D1D1F]">15 мин звонок</div>
                    </div>
                    <div className="rounded-xl bg-white p-3">
                      <div className="text-[#6B6B70]">Писать ТЗ</div>
                      <div className="mt-0.5 font-semibold text-[#1D1D1F]">0 страниц</div>
                    </div>
                    <div className="rounded-xl bg-[#1D1D1F] p-3 text-white">
                      <div className="text-zinc-400">На выходе</div>
                      <div className="mt-0.5 font-semibold text-[#C8FF00]">9 связок</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* WEEK 2 */}
              <div className="border-t-2 border-[#1D1D1F] pt-5">
                <div className="text-[13px] font-medium text-[#6B6B70]">
                  Неделя 2 · Первые цифры
                </div>
                <h3 className="mt-1.5 text-[24px] font-medium tracking-[-0.02em] text-[#1D1D1F]">
                  Сверка с таргетологом и вторая волна гипотез
                </h3>
                <p className="mt-2 text-[16px] leading-[1.55] text-[#636368]">
                  Смотрим реальный CTR и цену лида по первым 9 макетам: отключаем слабые заходы и
                  выпускаем новую пачку вокруг тех болей, которые дали дешёвые заявки.
                </p>

                {/* Visual Aid 2 */}
                <div className="mt-5 rounded-[18px] border border-[#E5E5EA] bg-[#F5F5F7] p-5 space-y-2.5">
                  <div className="text-[13px] font-semibold text-[#1D1D1F]">
                    Отбор по цифрам открута (а не на вкус)
                  </div>
                  <div className="space-y-2 text-[12.5px]">
                    <div className="flex items-center gap-3">
                      <span className="w-28 shrink-0 font-medium text-[#1D1D1F]">Угол сметы</span>
                      <div className="h-6 flex-1 overflow-hidden rounded-lg bg-white">
                        <div className="flex h-full w-[82%] items-center bg-[#C8FF00] px-2.5 text-[11.5px] font-semibold text-[#1D1D1F]">
                          CTR 3,2% · Масштабируем
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-28 shrink-0 text-[#636368]">Общий оффер</span>
                      <div className="h-6 flex-1 overflow-hidden rounded-lg bg-white">
                        <div className="flex h-full w-[34%] items-center bg-[#E5E5EA] px-2.5 text-[11.5px] text-[#636368]">
                          0,9% · Стоп
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* WEEK 3 */}
              <div className="border-t-2 border-[#1D1D1F] pt-5">
                <div className="text-[13px] font-medium text-[#6B6B70]">
                  Неделя 3 · Удержание цены заявки
                </div>
                <h3 className="mt-1.5 text-[24px] font-medium tracking-[-0.02em] text-[#1D1D1F]">
                  Модульные замены против выгорания (Ad Fatigue)
                </h3>
                <p className="mt-2 text-[16px] leading-[1.55] text-[#636368]">
                  Как только частота показов на лидере подходит к 2,5–3 — быстро меняем верхние
                  заголовки, первые 2 секунды видео и визуальный хук без перерисовки с нуля.
                </p>

                {/* Visual Aid 3 */}
                <div className="mt-5 rounded-[18px] border border-[#E5E5EA] bg-[#F5F5F7] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                    <span className="rounded-full bg-[#FDE2E8] px-3 py-1 font-medium text-[#9F1239]">
                      Частота 2,8 · клик дорожает
                    </span>
                    <span className="text-[#6B6B70]">→ за 24 часа →</span>
                    <span className="rounded-full bg-[#DCFCE7] px-3 py-1 font-semibold text-[#15803D]">
                      3 новых хука на том же ядре
                    </span>
                  </div>
                  <p className="mt-3 text-[13px] text-[#636368]">
                    Связка продолжает нести лиды на повышенном бюджете вместо провала в аукционе.
                  </p>
                </div>
              </div>

              {/* WEEK 4 */}
              <div className="border-t-2 border-[#1D1D1F] pt-5">
                <div className="text-[13px] font-medium text-[#6B6B70]">
                  Неделя 4 · Итог месяца (27–36 связок)
                </div>
                <h3 className="mt-1.5 text-[24px] font-medium tracking-[-0.02em] text-[#1D1D1F]">
                  Пакет под масштаб и база рабочих углов
                </h3>
                <p className="mt-2 text-[16px] leading-[1.55] text-[#636368]">
                  Фиксируем связки-победители во всех нужных форматах (4:5, 9:16, 1:1, 16:9),
                  передаём карту проверенных смыслов и готовим план на следующий месяц.
                </p>

                {/* Visual Aid 4 */}
                <div className="mt-5 rounded-[18px] border border-[#E5E5EA] bg-[#F5F5F7] p-5">
                  <div className="flex flex-wrap gap-2 text-[12px] font-medium">
                    <span className="rounded-lg bg-white px-3 py-1.5 text-[#1D1D1F] shadow-2xs">
                      ✓ 27–36 боевых креативов
                    </span>
                    <span className="rounded-lg bg-white px-3 py-1.5 text-[#1D1D1F] shadow-2xs">
                      ✓ Правки 1-го экрана посадки
                    </span>
                    <span className="rounded-lg bg-white px-3 py-1.5 text-[#1D1D1F] shadow-2xs">
                      ✓ База смыслов и исходники
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Included Bonus Tools Strip */}
            <div className="mt-16 rounded-[26px] border border-[#E5E5EA] bg-[#F5F5F7] p-7 sm:p-10">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF00] px-3 py-1 text-[12px] font-semibold text-[#1D1D1F]">
                    <Gift className="h-3.5 w-3.5" />
                    <span>Включено бесплатно в месячный формат</span>
                  </div>
                  <h3 className="mt-3 text-[24px] font-semibold tracking-[-0.02em] text-[#1D1D1F] sm:text-[28px]">
                    Три готовых инструмента, чтобы оплаченные клики не терялись
                  </h3>
                </div>
                <div className="num-clean text-[14px] font-medium text-[#636368]">
                  Отдельно на рынке: <span className="line-through">100 000 ₽</span> →{" "}
                  <strong className="text-[#1D1D1F]">0 ₽ в пакете</strong>
                </div>
              </div>

              <div className="mt-7 grid gap-5 lg:grid-cols-3">
                {BONUSES.map((bonus) => (
                  <div
                    key={bonus.title}
                    className="flex flex-col justify-between rounded-[20px] border border-[#E5E5EA] bg-white p-6"
                  >
                    <div>
                      <div className="text-[12.5px] font-medium text-[#3F6212]">{bonus.tag}</div>
                      <h4 className="mt-2 text-[18px] leading-snug font-semibold text-[#1D1D1F]">
                        {bonus.title}
                      </h4>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-[#636368]">
                        {bonus.text}
                      </p>
                    </div>
                    <div className="num-clean mt-5 border-t border-[#E5E5EA] pt-3.5 text-[13px] text-[#6B6B70]">
                      {bonus.separateValue} ·{" "}
                      <span className="font-semibold text-[#1D1D1F]">Бесплатно</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 6: CALCULATOR + PHONE LOCK-SCREEN NOTIFICATIONS
        ========================================================= */}
        <section id="calculator" className="border-b border-[#E5E5EA] bg-[#F5F5F7] py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="max-w-4xl text-[32px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[46px] lg:text-[52px]">
              <span className="text-[#1D1D1F]">
                Результат в&nbsp;телефоне, а&nbsp;не&nbsp;в&nbsp;отчётах на&nbsp;40&nbsp;слайдов.
              </span>{" "}
              <span className="text-[#636368]">
                Посчитайте, сколько бюджета можно спасти от&nbsp;выгорания уже в&nbsp;этом месяце.
              </span>
            </h2>

            <div className="mt-12">
              <FatigueCalculator />
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 7: PRICING + VISUAL 50/50 TIMELINE + CTR GUARANTEE
        ========================================================= */}
        <section id="pricing" className="border-b border-[#E5E5EA] bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="max-w-4xl text-[32px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[46px] lg:text-[52px]">
              <span className="text-[#1D1D1F]">Прозрачные условия входа.</span>{" "}
              <span className="text-[#636368]">
                Двойная защита от&nbsp;риска и&nbsp;не&nbsp;более 4&nbsp;проектов в&nbsp;работе
                одновременно.
              </span>
            </h2>

            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              {/* Flagship 1-Month Card */}
              <div className="tactile-shadow flex flex-col justify-between rounded-[26px] border-2 border-[#1D1D1F] bg-white p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#C8FF00] px-3.5 py-1 text-[12.5px] font-semibold text-[#1D1D1F]">
                      Основной формат · 30 дней под ключ
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1D1D1F]">
                      <span className="status-dot-live h-2 w-2 rounded-full" />
                      Открыто 2 из 4 мест на эту неделю
                    </span>
                  </div>

                  <h3 className="mt-5 text-[26px] leading-tight font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-[30px]">
                    Креативная стратегия и&nbsp;перформанс-сопровождение трафика
                  </h3>

                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="num-clean text-[44px] leading-none font-bold tracking-[-0.035em] text-[#1D1D1F] sm:text-[52px]">
                      150 000 ₽
                    </span>
                    <span className="text-[16px] text-[#636368]">за 30 дней работы</span>
                  </div>

                  {/* Visual 2-Step 50/50 Milestone Diagram */}
                  <div className="mt-6 rounded-2xl border border-[#E5E5EA] bg-[#F5F5F7] p-5">
                    <div className="text-[13.5px] font-semibold text-[#1D1D1F]">
                      Безопасный старт 50 / 50 для первого месяца
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl bg-white p-3.5 border border-black/5">
                        <div className="text-[11.5px] font-medium text-[#6B6B70]">
                          Этап 1 · День старта
                        </div>
                        <div className="num-clean mt-0.5 text-[18px] font-bold text-[#1D1D1F]">
                          75 000 ₽
                        </div>
                        <div className="mt-1 text-[12.5px] text-[#636368]">
                          Аудит, текст 1-го экрана посадки и матрица 3×3 за 48 часов
                        </div>
                      </div>
                      <div className="rounded-xl bg-white p-3.5 border border-black/5">
                        <div className="text-[11.5px] font-medium text-[#3F6212]">
                          Этап 2 · На 14-й день
                        </div>
                        <div className="num-clean mt-0.5 text-[18px] font-bold text-[#1D1D1F]">
                          75 000 ₽
                        </div>
                        <div className="mt-1 text-[12.5px] text-[#636368]">
                          Только когда вы уже увидели скорость и первые цифры открута
                        </div>
                      </div>
                    </div>
                  </div>

                  <ul className="mt-7 space-y-3 text-[15.5px] text-[#1D1D1F]">
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#3F6212]" />
                      <span>Первые 9 связок через 48 часов, всего до 27–36 креативов за месяц</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#3F6212]" />
                      <span>Обновление выгорающих связок-лидеров за 24 часа</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#3F6212]" />
                      <span>Все 3 бонуса бесплатно (текст посадки, регламент байеру, база углов)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#3F6212]" />
                      <span>Сервисная гарантия бесплатной пересборки матрицы по CTR</span>
                    </li>
                  </ul>
                </div>

                <a
                  href={getTelegramLink(TG_MESSAGES.retainerSplit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark-pill mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-[16px]"
                >
                  <span>Занять место в сопровождении</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C8FF00]" />
                </a>
              </div>

              {/* Entry 48h Sprint Card */}
              <div className="flex flex-col justify-between rounded-[26px] border border-[#E5E5EA] bg-[#F5F5F7] p-7 sm:p-10 lg:col-span-5">
                <div>
                  <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[12.5px] font-medium text-[#636368] shadow-2xs">
                    Разовый запуск · 48 часов
                  </span>

                  <h3 className="mt-5 text-[24px] leading-tight font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                    Тестовый спринт «Матрица 3×3»
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2.5">
                    <span className="num-clean text-[40px] leading-none font-bold tracking-[-0.03em] text-[#1D1D1F]">
                      49 000 ₽
                    </span>
                    <span className="text-[14px] text-[#636368]">за спринт</span>
                  </div>

                  <p className="mt-4 text-[15.5px] leading-relaxed text-[#636368]">
                    Чтобы проверить нашу скорость и&nbsp;силу гипотез на&nbsp;одном боевом запуске
                    перед переходом в&nbsp;месячный трек.
                  </p>

                  <ul className="mt-6 space-y-3 text-[15px] text-[#1D1D1F]">
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#1D1D1F]" />
                      <span>15-минутный бриф и разбор рекламного кабинета</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#1D1D1F]" />
                      <span>9 готовых креативов (3 угла боли × 3 формата) за 48 часов</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#1D1D1F]" />
                      <span>Рекомендации по первому экрану посадки и план теста</span>
                    </li>
                  </ul>

                  <div className="mt-6 rounded-2xl border border-[#E5E5EA] bg-white p-4 text-[13.5px] leading-relaxed text-[#636368]">
                    <strong className="font-semibold text-[#1D1D1F]">100% зачёт суммы:</strong> при
                    переходе на месячное сопровождение в течение 7 дней все 49 000 ₽ полностью
                    входят в оплату месяца.
                  </div>
                </div>

                <a
                  href={getTelegramLink(TG_MESSAGES.sprint48h)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lime-pill mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-[15.5px]"
                >
                  <span>Запустить спринт за 48 часов</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* CTR Service Guarantee Card */}
            <div className="mt-6 rounded-[24px] border border-[#E5E5EA] bg-[#EAF5EC] p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1D1D1F] text-[#C8FF00]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                    Сервисная гарантия на первый тест: не пробили ваш лучший CTR — вторая матрица
                    3×3 бесплатно
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#2F4F38]">
                    Если ни один из 9 стартовых креативов не покажет кликабельность выше вашего
                    текущего лучшего объявления, мы бесплатно пересоберём углы боли и выпустим ещё 9
                    новых гипотез за свой счёт.
                  </p>
                  <p className="mt-2 text-[13px] text-[#4A6B53]">
                    Условие честного замера: равномерный запуск всех 9 связок по одностраничному
                    регламенту против контрольного креатива в том же кабинете и доступ к цифрам
                    открута на 5–7 день.
                  </p>
                </div>
              </div>
            </div>

            {/* Clean 2-Column Qualification Filter */}
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="rounded-[22px] border border-[#E5E5EA] bg-[#F5F5F7] p-6 sm:p-7">
                <div className="text-[14px] font-semibold text-[#1D1D1F]">
                  Кому система быстро окупается
                </div>
                <ul className="mt-3.5 space-y-2.5 text-[14.5px] leading-relaxed text-[#454549]">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#3F6212]" />
                    <span>
                      Проектам с рабочим продуктом и рекламным бюджетом от 300 000 ₽ до 10+ млн
                      ₽/мес
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#3F6212]" />
                    <span>
                      Онлайн-школам, сервисам, недвижимости, клиникам, e-com, B2B и крупным
                      Telegram-воронкам
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#3F6212]" />
                    <span>
                      Командам, где решения принимаются по цифрам CTR и цены заявки, а не по вкусам
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-[22px] border border-[#E5E5EA] bg-[#F5F5F7] p-6 sm:p-7">
                <div className="text-[14px] font-semibold text-[#636368]">
                  С кем мы честно не работаем
                </div>
                <ul className="mt-3.5 space-y-2.5 text-[14.5px] leading-relaxed text-[#636368]">
                  <li className="flex items-start gap-2.5">
                    <X className="mt-1 h-4 w-4 shrink-0 text-[#9CA3AF]" />
                    <span>
                      Запуски без проверенного спроса с бюджетом 30–50 тыс. ₽ «на последние деньги»
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <X className="mt-1 h-4 w-4 shrink-0 text-[#9CA3AF]" />
                    <span>
                      Запросы «нарисуйте 3 баннера строго по нашему тексту и поиграйте со шрифтами»
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <X className="mt-1 h-4 w-4 shrink-0 text-[#9CA3AF]" />
                    <span>Серые и сомнительные вертикали без реальной ценности для клиента</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 8: QUESTION STICKER + FAQ
        ========================================================= */}
        <section id="faq" className="border-b border-[#E5E5EA] bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <h2 className="text-[32px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[46px]">
              <span className="text-[#1D1D1F]">Коротко о&nbsp;главном.</span>{" "}
              <span className="text-[#636368]">Ответы до&nbsp;старта — или спросите ниже.</span>
            </h2>

            <div className="mt-10">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 9: STUCKON ASYMMETRIC CLOSING SPLIT + COUNTDOWN CARD
        ========================================================= */}
        <section className="border-b border-[#E5E5EA] bg-[#F5F5F7] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="text-[34px] leading-[1.06] font-semibold tracking-[-0.035em] text-balance text-[#1D1D1F] sm:text-[50px]">
                  Ваша реклама уже крутится.{" "}
                  <span className="inline-block rounded-2xl bg-[#C8FF00] px-3 py-0.5">
                    Сделайте её выгодной.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-[17px] leading-[1.55] text-[#636368]">
                  Пришлите в&nbsp;Telegram 2–3 ваших текущих креатива и&nbsp;ссылку на&nbsp;посадку
                  — за&nbsp;24&nbsp;часа бесплатно разберём точки утечки бюджета и&nbsp;предложим
                  3&nbsp;свежих угла для нового теста.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href={getTelegramLink(TG_MESSAGES.freeAudit)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark-pill inline-flex items-center gap-2 rounded-full px-7 py-4 text-[16px]"
                  >
                    <span>Получить бесплатный разбор в Telegram</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C8FF00]" />
                  </a>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[15px] font-medium text-[#636368] transition-colors hover:text-[#1D1D1F]"
                  >
                    <span>Написать в WhatsApp</span>
                    <ChevronRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Right: Stuckon-inspired Live Slot & Turnaround Countdown Sticker Card */}
              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <div className="tactile-shadow w-full max-w-[340px] rounded-[24px] border border-black/6 bg-[#1D1D1F] p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-[#C8FF00] text-[12px] font-bold text-[#1D1D1F]">
                        A
                      </span>
                      <span className="text-[13.5px] font-semibold">adlvr.com</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 text-[11.5px] font-medium text-[#C8FF00]">
                      <span className="status-dot-live h-1.5 w-1.5 rounded-full" />2 / 4 слота
                    </span>
                  </div>

                  {/* Inner Countdown Sticker */}
                  <div className="mt-6 rounded-[18px] bg-[#FBEFE3] p-4 text-[#1D1D1F]">
                    <div className="text-[13px] font-semibold">До выхода первой матрицы 3×3</div>
                    <div className="num-clean mt-3 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-[10px] bg-[#F4DEC9] py-2">
                        <div className="text-[22px] font-bold">15</div>
                        <div className="text-[10.5px] text-[#6B6B70]">мин бриф</div>
                      </div>
                      <div className="rounded-[10px] bg-[#F4DEC9] py-2">
                        <div className="text-[22px] font-bold">48</div>
                        <div className="text-[10.5px] text-[#6B6B70]">часов</div>
                      </div>
                      <div className="rounded-[10px] bg-[#1D1D1F] py-2 text-[#C8FF00]">
                        <div className="text-[22px] font-bold">9</div>
                        <div className="text-[10.5px] text-zinc-300">креативов</div>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-[12.5px] leading-relaxed text-zinc-400">
                    Никаких длинных анкет: 15 минут созвона сегодня — готовая тестовая матрица уже
                    послезавтра.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          STUCKON-STYLE EDITORIAL FOOTER
      ========================================================= */}
      <footer className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 pb-8 sm:flex-row sm:items-start">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 text-[19px] font-semibold tracking-[-0.03em] text-[#1D1D1F]">
                <span className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-[7px] bg-[#1D1D1F]">
                  <span className="h-2 w-2 rounded-full bg-[#C8FF00]" />
                  <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-tl-[5px] bg-[#C8FF00]" />
                </span>
                <span>ADLVR</span>
              </div>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#636368]">
                Креативная стратегия и еженедельный выпуск рекламных связок для Meta, Telegram и
                РСЯ.
              </p>
            </div>

            <div className="flex flex-wrap gap-12 text-[14px]">
              <div className="space-y-2.5">
                <div className="font-semibold text-[#1D1D1F]">Разделы</div>
                <div className="flex flex-col gap-2 text-[#636368]">
                  <a href="#work" className="hover:text-[#1D1D1F]">
                    Матрица 3×3 и примеры
                  </a>
                  <a href="#editor" className="hover:text-[#1D1D1F]">
                    Разбор «Было → Стало»
                  </a>
                  <a href="#month" className="hover:text-[#1D1D1F]">
                    Месяц работы
                  </a>
                  <a href="#pricing" className="hover:text-[#1D1D1F]">
                    Условия и гарантия
                  </a>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="font-semibold text-[#1D1D1F]">Связь</div>
                <div className="flex flex-col gap-2 text-[#636368]">
                  <a
                    href={getTelegramLink(TG_MESSAGES.freeAudit)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#1D1D1F] hover:underline"
                  >
                    Telegram @d4nelss ›
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D1D1F]"
                  >
                    WhatsApp (резерв)
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-[#E5E5EA] pt-6 text-[13px] text-[#6B6B70] sm:flex-row">
            <span>© 2026 ADLVR · adlvr.com</span>
            <span>Первая матрица 3×3 за 48 часов · До 36 боевых связок в месяц</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
