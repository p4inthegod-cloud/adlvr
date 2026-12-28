import { ArrowUpRight, Check, ChevronRight, Gift, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HeroStoryStage } from "@/components/HeroStoryStage";
import { MatrixVisualMap } from "@/components/MatrixVisualMap";
import { CopyDiffShowcase } from "@/components/CopyDiffShowcase";
import { FatigueCalculator } from "@/components/FatigueCalculator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { getTelegramLink, TG_MESSAGES, WHATSAPP_URL } from "@/lib/contacts";

const MONTH_MODULES = [
  {
    big: "48 часов",
    title: "Быстрый старт без ТЗ",
    desc: "15-минутный бриф + аудит кабинета → первая матрица 3×3 (9 креативов) готова к запуску.",
  },
  {
    big: "27–36 шт.",
    title: "Еженедельные гипотезы",
    desc: "Натив, твёрдые офферы с цифрами, кейсы и короткие видео-хуки по реальным данным открута.",
  },
  {
    big: "24 часа",
    title: "Замены от выгорания",
    desc: "Связка проседает по частоте — быстро меняем заголовки и первые 2 секунды без перерисовки с нуля.",
  },
  {
    big: "Раз в 7 дней",
    title: "Посадка и сверка с байером",
    desc: "Точечные правки 1-го экрана сайта/бота + еженедельный разбор цифр и план тестов таргетологу.",
  },
];

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-white text-[#1D1D1F]">
      <Navbar />

      <main>
        {/* =========================================================
            1. ПЕРВЫЙ ЭКРАН: ГЛАВНАЯ СУТЬ + 4 МЕХАНИКИ КРУПНО
        ========================================================= */}
        <section className="relative overflow-hidden border-b border-[#E5E5EA] pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="hero-stripes pointer-events-none absolute inset-0" />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-block rounded-full bg-[#F5F5F7] px-3.5 py-1 text-[13px] font-medium text-[#636368]">
                Meta · Telegram · Яндекс РСЯ · сопровождение на 30 дней под ключ
              </div>

              <h1 className="mt-5 text-[38px] leading-[1.04] font-semibold tracking-[-0.04em] text-balance text-[#1D1D1F] sm:text-[58px] lg:text-[72px]">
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

              <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-[1.52] text-[#636368] sm:text-[19px]">
                Закрываем выгорание рекламы и&nbsp;слив бюджета на&nbsp;«красивые»,
                но&nbsp;некликабельные макеты. Системный конвейер гипотез без&nbsp;ваших ТЗ
                и&nbsp;ручного контроля.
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
                  <span>Бесплатный разбор вашей связки за 24ч</span>
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <HeroStoryStage />
          </div>
        </section>

        {/* =========================================================
            2. ПРОБЛЕМА + КОМПАКТНОЕ «БЫЛО → СТАЛО» БЕЗ ПУСТОТЫ
        ========================================================= */}
        <section id="problem" className="border-b border-[#E5E5EA] bg-[#F5F5F7] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="max-w-4xl text-[30px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[44px] lg:text-[48px]">
              <span className="text-[#1D1D1F]">Мы не рисуем «баннеры по&nbsp;ТЗ».</span>{" "}
              <span className="text-[#636368]">
                Мы убираем общую воду в&nbsp;рекламе и&nbsp;стыкуем её с&nbsp;первым экраном
                посадки.
              </span>
            </h2>

            <div className="mt-9">
              <CopyDiffShowcase />
            </div>
          </div>
        </section>

        {/* =========================================================
            3. МЕХАНИКА МАТРИЦЫ 3×3 + ЧТО ВХОДИТ В 30 ДНЕЙ (КРУПНО)
        ========================================================= */}
        <section id="system" className="border-b border-[#E5E5EA] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="max-w-4xl text-[30px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[44px] lg:text-[48px]">
              <span className="text-[#1D1D1F]">Сначала матрица 3×3 — потом масштаб.</span>{" "}
              <span className="text-[#636368]">
                Как работает конвейер связок на&nbsp;протяжении 30&nbsp;дней.
              </span>
            </h2>

            <div className="mt-9">
              <MatrixVisualMap />
            </div>

            {/* 4 Крупных блока состава месяца (без лишней энциклопедии) */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MONTH_MODULES.map((mod) => (
                <div
                  key={mod.title}
                  className="rounded-[20px] border border-[#E5E5EA] bg-[#F5F5F7] p-5"
                >
                  <div className="num-clean text-[30px] leading-none font-bold tracking-[-0.035em] text-[#1D1D1F]">
                    {mod.big}
                  </div>
                  <div className="mt-2.5 text-[16px] font-semibold text-[#1D1D1F]">{mod.title}</div>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#636368]">{mod.desc}</p>
                </div>
              ))}
            </div>

            {/* Компактная плашка 3 включённых бонусов-инструментов */}
            <div className="mt-4 flex flex-col justify-between gap-3 rounded-[20px] border border-[#E5E5EA] bg-[#FAFAFC] px-6 py-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2 text-[14px]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF00] px-3 py-0.5 text-[12px] font-bold text-[#1D1D1F]">
                  <Gift className="h-3.5 w-3.5" />3 бонуса включено
                </span>
                <span className="font-medium text-[#1D1D1F]">
                  Готовый текст 1-го экрана посадки · Регламент тестов таргетологу · Все исходники
                </span>
              </div>
              <span className="num-clean shrink-0 text-[13px] text-[#636368]">
                Отдельно <span className="line-through">100 000 ₽</span> →{" "}
                <strong className="text-[#1D1D1F]">0 ₽ в пакете</strong>
              </span>
            </div>
          </div>
        </section>

        {/* =========================================================
            4. КАЛЬКУЛЯТОР ВЫГОРАНИЯ (КРУПНЫЕ ЦИФРЫ ПОТЕРЬ)
        ========================================================= */}
        <section id="calculator" className="border-b border-[#E5E5EA] bg-[#F5F5F7] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="max-w-3xl text-[30px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[44px]">
              <span className="text-[#1D1D1F]">Сколько сжигает выгорание.</span>{" "}
              <span className="text-[#636368]">
                Двиньте ползунок под ваш бюджет и&nbsp;рост цены заявки.
              </span>
            </h2>

            <div className="mt-8">
              <FatigueCalculator />
            </div>
          </div>
        </section>

        {/* =========================================================
            5. УСЛОВИЯ, БЕЗОПАСНЫЙ ВХОД 50/50 И ГАРАНТИЯ CTR
        ========================================================= */}
        <section id="pricing" className="border-b border-[#E5E5EA] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h2 className="max-w-3xl text-[30px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[44px]">
                <span className="text-[#1D1D1F]">Форматы работы.</span>{" "}
                <span className="text-[#636368]">Этапный вход и&nbsp;гарантия на&nbsp;первый тест.</span>
              </h2>
              <p className="text-[13.5px] text-[#6B6B70]">
                Для проектов с рекламным бюджетом от 300 000 ₽/мес
              </p>
            </div>

            <div className="mt-9 grid gap-6 lg:grid-cols-12">
              {/* Главный формат: 1 месяц */}
              <div className="tactile-shadow flex flex-col justify-between rounded-[26px] border-2 border-[#1D1D1F] bg-white p-7 sm:p-9 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#C8FF00] px-3.5 py-1 text-[12.5px] font-bold text-[#1D1D1F]">
                      Основной формат · 30 дней под ключ
                    </span>
                    <span className="text-[13px] text-[#636368]">
                      Ведём не более 4 проектов в месяц
                    </span>
                  </div>

                  <h3 className="mt-4 text-[24px] leading-tight font-semibold tracking-[-0.02em] text-[#1D1D1F] sm:text-[28px]">
                    Креативная стратегия и&nbsp;сопровождение трафика
                  </h3>

                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="num-clean text-[46px] leading-none font-bold tracking-[-0.04em] text-[#1D1D1F] sm:text-[56px]">
                      150 000 ₽
                    </span>
                    <span className="text-[16px] text-[#636368]">/ месяц</span>
                  </div>

                  {/* Компактная наглядная схема 50/50 */}
                  <div className="mt-6 grid gap-3 rounded-2xl border border-[#E5E5EA] bg-[#F5F5F7] p-4 sm:grid-cols-2">
                    <div className="rounded-xl bg-white p-3.5">
                      <div className="text-[11.5px] text-[#6B6B70]">Этап 1 · На старте</div>
                      <div className="num-clean mt-0.5 text-[22px] font-bold text-[#1D1D1F]">
                        75 000 ₽
                      </div>
                      <div className="mt-0.5 text-[12.5px] text-[#636368]">
                        Аудит, 1-й экран посадки и матрица 3×3 за 48ч
                      </div>
                    </div>
                    <div className="rounded-xl bg-white p-3.5">
                      <div className="text-[11.5px] font-medium text-[#3F6212]">
                        Этап 2 · На 14-й день
                      </div>
                      <div className="num-clean mt-0.5 text-[22px] font-bold text-[#1D1D1F]">
                        75 000 ₽
                      </div>
                      <div className="mt-0.5 text-[12.5px] text-[#636368]">
                        Только после первых цифр открута в кабинете
                      </div>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5 text-[15px] text-[#1D1D1F]">
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#3F6212]" />
                      <span>До 27–36 боевых креативов за месяц + замены хуков за 24 часа</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#3F6212]" />
                      <span>Правки первого экрана посадки и еженедельная сверка с байером</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#3F6212]" />
                      <span>Все 3 бонуса-инструмента и сервисная гарантия пробития CTR</span>
                    </li>
                  </ul>
                </div>

                <a
                  href={getTelegramLink(TG_MESSAGES.retainerSplit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark-pill mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-[16px]"
                >
                  <span>Обсудить сопровождение в Telegram</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C8FF00]" />
                </a>
              </div>

              {/* Второй формат: Тестовый спринт 48ч */}
              <div className="flex flex-col justify-between rounded-[26px] border border-[#E5E5EA] bg-[#F5F5F7] p-7 sm:p-9 lg:col-span-5">
                <div>
                  <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[12.5px] font-medium text-[#636368]">
                    Точка входа · разовый тест
                  </span>

                  <h3 className="mt-4 text-[24px] leading-tight font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                    Спринт «Матрица 3×3 за 48ч»
                  </h3>

                  <div className="mt-4 flex items-baseline gap-2.5">
                    <span className="num-clean text-[42px] leading-none font-bold tracking-[-0.035em] text-[#1D1D1F]">
                      49 000 ₽
                    </span>
                    <span className="text-[14px] text-[#636368]">разово</span>
                  </div>

                  <ul className="mt-6 space-y-2.5 text-[15px] text-[#1D1D1F]">
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#1D1D1F]" />
                      <span>15-минутный бриф без ТЗ и аудит кабинета</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#1D1D1F]" />
                      <span>9 готовых связок (3 угла боли × 3 формата) за 48 часов</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#1D1D1F]" />
                      <span>Разбор первого экрана посадки и регламент сплит-теста</span>
                    </li>
                  </ul>

                  <div className="mt-6 rounded-2xl border border-[#E5E5EA] bg-white p-4 text-[13.5px] leading-snug text-[#636368]">
                    <strong className="font-semibold text-[#1D1D1F]">100% зачёт в месяц:</strong> при
                    переходе на полное ведение в течение 7 дней все 49 000 ₽ входят в стоимость
                    месяца.
                  </div>
                </div>

                <a
                  href={getTelegramLink(TG_MESSAGES.sprint48h)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lime-pill mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-[15.5px]"
                >
                  <span>Запустить спринт 3×3</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Компактная плашка гарантии CTR */}
            <div className="mt-5 flex flex-col gap-3.5 rounded-[22px] border border-[#D8ECDC] bg-[#EAF5EC] p-5 sm:flex-row sm:items-center sm:gap-5 sm:px-7">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1D1D1F] text-[#C8FF00]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="text-[14.5px] leading-snug text-[#1D1D1F]">
                <strong>Сервисная гарантия CTR:</strong> если при запуске по регламенту ни одна из 9
                стартовых связок не обойдёт ваше лучшее текущее объявление по кликабельности —
                бесплатно соберём вторую матрицу 3×3 за свой счёт.
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. КОРОТКИЙ FAQ + ЛЁГКИЙ ШАГ НА БЕСПЛАТНЫЙ РАЗБОР
        ========================================================= */}
        <section id="faq" className="border-b border-[#E5E5EA] bg-[#F5F5F7] py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <h2 className="text-[30px] leading-[1.08] font-medium tracking-[-0.035em] sm:text-[42px]">
              <span className="text-[#1D1D1F]">Частые вопросы.</span>{" "}
              <span className="text-[#636368]">Или напишите вашу задачу напрямую.</span>
            </h2>

            <div className="mt-8">
              <FaqAccordion />
            </div>

            {/* Компактный финальный блок без таймеров и лишних плашек */}
            <div className="tactile-shadow mt-12 rounded-[26px] border border-[#E5E5EA] bg-white p-7 text-center sm:p-11">
              <h2 className="mx-auto max-w-2xl text-[28px] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-[#1D1D1F] sm:text-[38px]">
                Пришлите 2–3 текущих креатива — за&nbsp;24&nbsp;часа покажем,{" "}
                <span className="inline-block rounded-xl bg-[#C8FF00] px-2.5 py-0.5">
                  где теряются заявки
                </span>
              </h2>

              <p className="mx-auto mt-3.5 max-w-xl text-[16px] leading-relaxed text-[#636368]">
                Бесплатно разберём рекламу и&nbsp;первый экран вашей посадки, после чего предложим
                3&nbsp;свежих угла для теста.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-5">
                <a
                  href={getTelegramLink(TG_MESSAGES.freeAudit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark-pill inline-flex items-center gap-2 rounded-full px-7 py-4 text-[16px]"
                >
                  <span>Написать в Telegram</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C8FF00]" />
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14.5px] font-medium text-[#636368] underline decoration-black/20 underline-offset-4 hover:text-[#1D1D1F]"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-[13.5px] text-[#6B6B70] sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-2 font-semibold text-[#1D1D1F]">
            <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden rounded-[6px] bg-[#1D1D1F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF00]" />
            </span>
            <span>ADLVR · adlvr.com</span>
          </div>
          <span>Креативная стратегия и сопровождение трафика (Meta, Telegram, РСЯ)</span>
          <a
            href={getTelegramLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#1D1D1F] hover:underline"
          >
            Telegram @d4nelss ›
          </a>
        </div>
      </footer>
    </div>
  );
}
