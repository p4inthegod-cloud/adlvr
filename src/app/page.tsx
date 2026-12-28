import {
  ArrowUpRight,
  Check,
  Clock,
  Gauge,
  Gift,
  Layers,
  RefreshCw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Target,
  X,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InteractiveMatrix } from "@/components/InteractiveMatrix";
import { CreativeSpecimens } from "@/components/CreativeSpecimens";
import { FatigueCalculator } from "@/components/FatigueCalculator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { getTelegramLink, TG_MESSAGES, WHATSAPP_URL } from "@/lib/contacts";

const DELIVERABLES = [
  {
    step: "01",
    badge: "СТАРТ ЗА 48 ЧАСОВ",
    title: "Быстрый запуск без ТЗ: 15-минутный бриф → боевая матрица 3×3",
    description:
      "Короткий созвон на 15 минут + гостевой доступ к текущему рекламному кабинету. Уже через 48 часов вы получаете первую боевую матрицу из 9 креативов (3 разных угла боли × 3 рабочих формата), готовую к заливу.",
    metric: "Fast Win: первые тесты в откруте через 2 суток вместо 2 недель",
    icon: Zap,
  },
  {
    step: "02",
    badge: "НЕДЕЛИ 1–4 · КОНВЕЙЕР",
    title: "Еженедельный выпуск новых гипотез: 27–36 боевых креативов за месяц",
    description:
      "Натив и Pattern Interrupt против баннерной слепоты, твёрдые офферы с цифрами, кейс-карточки и короткие видео-хуки. Каждая новая пачка собирается на основе реальных данных открута прошлой недели, а не догадок.",
    metric: "Системный поток связок под Meta, Telegram Ads или РСЯ",
    icon: Layers,
  },
  {
    step: "03",
    badge: "ЧАСТОТА > 2.5 · ANTI-FATIGUE",
    title: "Модульные итерации победителей против выгорания рекламы",
    description:
      "Как только лучшая связка начинает проседать по частоте и дорожать в клике — за 24 часа обновляем верхние заголовки, первые 2 секунды видео и углы подачи без долгой перерисовки макета с нуля.",
    metric: "Удержание низкого CPL на масштабировании бюджета",
    icon: RefreshCw,
  },
  {
    step: "04",
    badge: "МОСТ КРЕАТИВ → ЛИД",
    title: "Аудит разрыва «Креатив → Посадка» (сайт, квиз или Telegram-бот)",
    description:
      "Дешёвый клик бесполезен, если посадка не продолжает обещание рекламы. Разбираем первый экран вашего сайта, квиза или бота и даём точечные правки заголовков и оффера, чтобы клики конвертировались в заявки.",
    metric: "Рост конверсии из клика в квалифицированную заявку (CR1)",
    icon: Target,
  },
  {
    step: "05",
    badge: "КАЖДЫЕ 7 ДНЕЙ · ЦИФРЫ",
    title: "Еженедельная сверка по метрикам и протокол сплит-тестов для байера",
    description:
      "Никаких отчётов «ради галочки». Каждую неделю проводим наглядный разбор с вашим таргетологом: какие углы победили по CTR и CPL, какие связки режем, а какие масштабируем в следующий спринт.",
    metric: "Прозрачное управление бюджетом без слива на слабые тесты",
    icon: Sliders,
  },
];

const VALUE_STACK = [
  {
    type: "CORE",
    title: "Аудит рекламного кабинета + Стартовая боевая матрица 3×3 за 48ч",
    detail: "Вскрытие исторических метрик + первые 9 гипотез (3 угла боли × 3 формата)",
    value: "65 000 ₽",
  },
  {
    type: "CORE",
    title: "Еженедельный конвейер новых рекламных связок (до 27–36 боевых креативов)",
    detail: "Статика с цифрами, нативный Pattern Interrupt, кейсы и короткие видео-хуки",
    value: "160 000 ₽",
  },
  {
    type: "CORE",
    title: "Модульные Anti-Fatigue итерации связок-победителей за 24 часа",
    detail: "Оперативная замена заголовков и первых 2 секунд при росте частоты показов",
    value: "60 000 ₽",
  },
  {
    type: "CORE",
    title: "Аудит разрыва «Креатив → Посадка» для сайта, квиза или Telegram-бота",
    detail: "Стыковка смыслов объявления и первого экрана для роста конверсии в лид",
    value: "45 000 ₽",
  },
  {
    type: "CORE",
    title: "4 еженедельные сверки по цифрам открута с вашим таргетологом",
    detail: "Анализ CTR, CPC, CPL и карта масштабирования победивших углов на неделю",
    value: "40 000 ₽",
  },
  {
    type: "BONUS",
    title: "БОНУС №1 · Одностраничный протокол сплит-тестов 3×3 для таргетолога",
    detail: "Готовый регламент лимитов и отсева, чтобы байер не слил бюджет на хаотичный залив",
    value: "35 000 ₽",
  },
  {
    type: "BONUS",
    title: "БОНУС №2 · Готовый рерайт первого экрана вашей посадки (Message-Match)",
    detail: "Точные формулировки заголовка, буллитов и CTA — копируйте и внедряйте за 20 минут",
    value: "45 000 ₽",
  },
  {
    type: "BONUS",
    title: "БОНУС №3 · Закрытая база углов проекта (Project Angle Vault) + все исходники",
    detail: "Все найденные рабочие связки, хуки и модульные шаблоны остаются у вашей команды навсегда",
    value: "40 000 ₽",
  },
];

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-black text-white">
      <Navbar />

      <main>
        {/* =========================================================
            HERO: ZEROED DENOMINATOR + CLEAR CATEGORY POSITION
        ========================================================= */}
        <section className="relative overflow-hidden border-b border-white/10 pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="bg-swiss-grid pointer-events-none absolute inset-0" />
          <div className="hero-lime-glow pointer-events-none absolute inset-0" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Avatar Filter Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-zinc-950/90 px-3.5 py-1.5 backdrop-blur-md">
              <span className="rounded-full bg-[#C8FF00] px-2 py-0.5 font-mono-tech text-[10px] font-extrabold tracking-wider text-black uppercase">
                30 ДНЕЙ ПОД КЛЮЧ
              </span>
              <span className="font-mono-tech text-[11px] tracking-wide text-zinc-300">
                META ADS · TELEGRAM · РСЯ — ДЛЯ ПРОЕКТОВ С АКТИВНЫМ ПЛАТНЫМ ТРАФИКОМ
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-7 max-w-5xl text-4xl leading-[1.04] font-extrabold tracking-[-0.038em] text-balance text-white sm:text-6xl lg:text-[68px]">
              Останавливаем выгорание рекламы и&nbsp;
              <span className="text-[#C8FF00]">снижаем цену заявки</span> — без&nbsp;ТЗ
              и&nbsp;ручного контроля.
            </h1>

            {/* Subheadline */}
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
              Закрываем главную причину дорогого лида — слив бюджета на&nbsp;«красивые»,
              но&nbsp;некликабельные макеты. Вы отдаёте{" "}
              <span className="font-semibold text-white">15&nbsp;минут на&nbsp;бриф</span>,
              а&nbsp;уже через{" "}
              <span className="font-semibold text-[#C8FF00]">48&nbsp;часов</span> запускаете первую
              боевую матрицу <span className="font-semibold text-white">3×3</span> и&nbsp;получаете
              системный конвейер рабочих связок на&nbsp;весь месяц.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#offer"
                className="btn-lime inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm sm:text-base"
              >
                <span>Забрать слот · Первая матрица за 48ч</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={getTelegramLink(TG_MESSAGES.freeAudit)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-7 py-4 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-white/[0.08] sm:text-base"
              >
                <span>Бесплатный разбор 2–3 креативов за 24ч</span>
                <ArrowUpRight className="h-4 w-4 text-[#C8FF00]" />
              </a>
            </div>

            {/* Micro-trust line */}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-xs text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF00]" />0 страниц ТЗ от вас
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF00]" />
                Безопасный вход 50/50 (вторая часть на 14-й день)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF00]" />
                Максимум 4 проекта одновременно
              </span>
            </div>

            {/* 4-Metric Hormozi Value Equation Strip */}
            <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-[#08080A] p-6">
                <div className="font-mono-tech text-[11px] tracking-wider text-zinc-400 uppercase">
                  СКОРОСТЬ ДО ПЕРВОГО ТЕСТА
                </div>
                <div className="mt-2 font-mono-tech text-3xl font-extrabold text-[#C8FF00]">
                  48 ЧАСОВ
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Первая матрица 3×3 (9 креативов: 3 угла боли × 3 формата) готова к заливу в кабинет.
                </p>
              </div>

              <div className="bg-[#08080A] p-6">
                <div className="font-mono-tech text-[11px] tracking-wider text-zinc-400 uppercase">
                  УСИЛИЯ С ВАШЕЙ СТОРОНЫ
                </div>
                <div className="mt-2 font-mono-tech text-3xl font-extrabold text-white">
                  15 МИНУТ
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Один голосовой бриф на старте. Никаких брифов на 10 листов и микроменеджмента.
                </p>
              </div>

              <div className="bg-[#08080A] p-6">
                <div className="font-mono-tech text-[11px] tracking-wider text-zinc-400 uppercase">
                  ОБЪЁМ ГИПОТЕЗ ЗА 30 ДНЕЙ
                </div>
                <div className="mt-2 font-mono-tech text-3xl font-extrabold text-white">
                  27–36 ШТ.
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Еженедельные боевые связки + модульные замены хуков на основе реальных цифр открута.
                </p>
              </div>

              <div className="bg-[#08080A] p-6">
                <div className="font-mono-tech text-[11px] tracking-wider text-zinc-400 uppercase">
                  ПЕРЕВОРОТ РИСКА
                </div>
                <div className="mt-2 font-mono-tech text-3xl font-extrabold text-[#C8FF00]">
                  2× МАТРИЦА
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Не пробили ваш лучший CTR на первой матрице — выпускаем вторую 3×3 бесплатно.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 01: EDITORIAL WHITE MANIFESTO (CATEGORY OF ONE)
        ========================================================= */}
        <section
          id="position"
          className="border-b border-black/10 bg-[#F6F6F3] py-20 text-[#09090B] sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#09090B] px-3.5 py-1 font-mono-tech text-[11px] font-semibold text-[#C8FF00]">
                  <span>01 // ПОЗИЦИЯ · CATEGORY OF ONE</span>
                </div>
                <h2 className="mt-5 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-[#09090B] sm:text-5xl">
                  Мы не рисуем «баннеры по&nbsp;ТЗ». Мы&nbsp;чиним экономику вашего рекламного
                  аукциона.
                </h2>
              </div>
              <p className="text-base leading-relaxed text-zinc-700 lg:col-span-5">
                В&nbsp;80% проектов дорогой лид возникает не&nbsp;из-за «плохих настроек
                таргетолога», а&nbsp;потому что аудитория за&nbsp;0.3&nbsp;секунды пролистывает
                примелькавшийся оффер, либо кликает и&nbsp;уходит с&nbsp;несостыкованного первого
                экрана посадки.
              </p>
            </div>

            {/* 3-Column Comparison Matrix */}
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {/* Column 1: Freelancer */}
              <div className="flex flex-col justify-between rounded-2xl border border-black/12 bg-white p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-semibold text-zinc-500 uppercase">
                      ДИЗАЙНЕР / ФРИЛАНСЕР
                    </span>
                    <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-zinc-600">
                      Позиция «рук»
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[#09090B]">
                    Делает «красиво», но ждёт от вас готовые смыслы
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm text-zinc-700">
                    <li className="flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                      <span>Требует подробное ТЗ, тексты заголовков и референсы на каждый макет</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                      <span>Плодит 5 одинаковых картинок с одним и тем же нерабочим углом оффера</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                      <span>Не видит цифр кабинета, частоты выгорания и конверсии вашей посадки</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 border-t border-black/10 pt-4 font-mono-tech text-xs text-zinc-500">
                  ИТОГ: Экономия 20к на картинках → слив 200–400к ₽ рекламного бюджета
                </div>
              </div>

              {/* Column 2: Classic Agency */}
              <div className="flex flex-col justify-between rounded-2xl border border-black/12 bg-white p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-semibold text-zinc-500 uppercase">
                      ПОТОКОВОЕ АГЕНТСТВО
                    </span>
                    <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-zinc-600">
                      Долгий цикл
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[#09090B]">
                    Согласует презентации, пока ваша связка сгорает
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm text-zinc-700">
                    <li className="flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                      <span>2 недели на брифы, аккаунт-менеджеров и раскачку до первого запуска</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                      <span>Работу по факту передают младшему дизайнеру на потоке из 25 клиентов</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                      <span>Когда связка выгорела в среду, замену присылают к концу следующей недели</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 border-t border-black/10 pt-4 font-mono-tech text-xs text-zinc-500">
                  ИТОГ: Медленная реакция на аукцион и раздутая цена заявки
                </div>
              </div>

              {/* Column 3: ADLVR Category of One */}
              <div className="flex flex-col justify-between rounded-2xl border-2 border-[#09090B] bg-[#09090B] p-7 text-white shadow-2xl">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-bold text-[#C8FF00] uppercase">
                      ADLVR · CREATIVE STRATEGY
                    </span>
                    <span className="rounded-full bg-[#C8FF00] px-2.5 py-0.5 font-mono-tech text-[11px] font-extrabold text-black">
                      Позиция денег
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-white">
                    Инженерный конвейер гипотез от реальных цифр открута
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm text-zinc-200">
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                      <span>
                        Сами вытаскиваем углы боли из кабинета и продукта — 15 минут брифа без ТЗ
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                      <span>
                        Боевая матрица 3×3 через 48ч + еженедельные спринты (27–36 связок/мес)
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                      <span>
                        Модульные замены от выгорания за 24ч + точечный ремонт первого экрана посадки
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 border-t border-white/15 pt-4 font-mono-tech text-xs font-semibold text-[#C8FF00]">
                  ИТОГ: Системное снижение CPL и масштабирование рабочих связок
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 02: INTERACTIVE 3x3 MATRIX + SPECIMENS
        ========================================================= */}
        <section id="matrix" className="border-b border-white/10 bg-black py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-[#C8FF00] uppercase">
                02 // МЕТОДОЛОГИЯ СПРИНТА · МАТРИЦА 3×3
              </div>
              <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-white sm:text-5xl">
                Почему мы запускаем матрицу 3×3 вместо «5&nbsp;похожих картинок»
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                Никто заранее не&nbsp;угадает связку-чемпиона в&nbsp;голове. Поэтому за&nbsp;первые
                48&nbsp;часов мы пересекаем{" "}
                <span className="font-semibold text-white">3&nbsp;фундаментальных угла боли</span>{" "}
                с&nbsp;<span className="font-semibold text-white">3&nbsp;форматами подачи</span> —
                и&nbsp;за&nbsp;один сплит-тест математически находим связку, которая бьёт рекорды
                CTR.
              </p>
            </div>

            <div className="mt-10">
              <InteractiveMatrix />
            </div>

            <CreativeSpecimens />
          </div>
        </section>

        {/* =========================================================
            SECTION 03: WHAT'S INCLUDED IN 1 MONTH TURNKEY
        ========================================================= */}
        <section id="system" className="border-b border-white/10 bg-[#050507] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <div className="font-mono-tech text-xs font-semibold tracking-wider text-[#C8FF00] uppercase">
                  03 // ЧТО ВХОДИТ В 1 МЕСЯЦ РАБОТЫ (ПОД КЛЮЧ)
                </div>
                <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
                  30 дней непрерывного производства и&nbsp;защиты ваших рекламных связок
                </h2>
              </div>
              <div className="rounded-xl border border-white/12 bg-black px-4 py-3 font-mono-tech text-xs text-zinc-300">
                Формат: <span className="font-bold text-[#C8FF00]">Done-For-You (под ключ)</span> ·
                Meta / Telegram / РСЯ
              </div>
            </div>

            {/* 5 Core Deliverables */}
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
              {DELIVERABLES.map((item, idx) => {
                const Icon = item.icon;
                const colSpan = idx < 2 ? "lg:col-span-3" : "lg:col-span-2";
                return (
                  <div
                    key={item.step}
                    className={`${colSpan} flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0B0B0F] p-6 transition-colors hover:border-white/25 sm:p-7`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded-full border border-[#C8FF00]/30 bg-[#C8FF00]/10 px-3 py-1 font-mono-tech text-[10px] font-bold tracking-wider text-[#C8FF00]">
                          {item.badge}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-black text-white">
                          <Icon className="h-4 w-4 text-[#C8FF00]" />
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg leading-snug font-bold text-white sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4 font-mono-tech text-[11px] font-medium text-zinc-300">
                      <span className="text-[#C8FF00]">→ </span>
                      {item.metric}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 30-Day Rhythm Bar */}
            <div className="mt-8 rounded-2xl border border-white/12 bg-black p-6 sm:p-8">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                РИТМ СПРИНТОВ НА 30 ДНЕЙ (БЕЗ РУЧНОГО КОНТРОЛЯ С ВАШЕЙ СТОРОНЫ)
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="border-l-2 border-[#C8FF00] pl-4">
                  <div className="font-mono-tech text-xs font-bold text-[#C8FF00]">
                    ЧАСЫ 0–48
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    Бриф 15 мин + Матрица №1
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Аудит кабинета, разбор первого экрана посадки и выпуск первых 9 креативов +
                    протокол теста.
                  </p>
                </div>

                <div className="border-l-2 border-white/25 pl-4">
                  <div className="font-mono-tech text-xs font-bold text-zinc-300">
                    ДНИ 5–10
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    Замер открута + Спринт №2
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Отсекаем слабые углы по цифрам CTR/CPL, масштабируем лидеров и выпускаем новую
                    волну гипотез.
                  </p>
                </div>

                <div className="border-l-2 border-white/25 pl-4">
                  <div className="font-mono-tech text-xs font-bold text-zinc-300">
                    ДНИ 11–20
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    Anti-Fatigue + Спринт №3
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Модульные итерации заголовков и первых 2 сек на связках с растущей частотой +
                    новые нативные углы.
                  </p>
                </div>

                <div className="border-l-2 border-[#C8FF00] pl-4">
                  <div className="font-mono-tech text-xs font-bold text-[#C8FF00]">
                    ДНИ 21–30
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    Спринт №4 + Angle Vault
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Финальный пакет связок под масштабирование, сводная карта победивших смыслов и
                    передача всех активов.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 04: AD FATIGUE BLEED CALCULATOR
        ========================================================= */}
        <section id="calculator" className="border-b border-white/10 bg-black py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FatigueCalculator />
          </div>
        </section>

        {/* =========================================================
            SECTION 05: HORMOZI SPLINTER VALUE STACK & PRICING
        ========================================================= */}
        <section id="offer" className="border-b border-white/10 bg-[#050507] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-[#C8FF00] uppercase">
                05 // ПОЛНЫЙ СТЕК ЦЕННОСТИ И ФОРМАТЫ ВХОДА
              </div>
              <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
                Вся система креативного стратега по&nbsp;цене ниже одного штатного специалиста
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                Никаких налогов на&nbsp;ФОТ, отпусков, раскачки и&nbsp;ожидания ТЗ. Вы получаете
                готовый конвейер связок и&nbsp;3&nbsp;инструментальных бонуса, которые остаются
                в&nbsp;вашем бизнесе навсегда.
              </p>
            </div>

            {/* Splinter Stack Ledger */}
            <div className="mt-10 overflow-hidden rounded-2xl border border-white/12 bg-[#0A0A0E]">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-6 py-4">
                <span className="font-mono-tech text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                  СОСТАВ 30-ДНЕВНОЙ СИСТЕМЫ ADLVR (SPLINTER STACK)
                </span>
                <span className="hidden font-mono-tech text-xs text-zinc-400 sm:inline">
                  РЫНОЧНАЯ ЦЕННОСТЬ ОТДЕЛЬНО
                </span>
              </div>

              <div className="divide-y divide-white/8">
                {VALUE_STACK.map((row) => {
                  const isBonus = row.type === "BONUS";
                  return (
                    <div
                      key={row.title}
                      className={`flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center ${
                        isBonus ? "bg-[#C8FF00]/[0.04]" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {isBonus ? (
                          <Gift className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                        ) : (
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                        )}
                        <div>
                          <div
                            className={`text-sm font-semibold sm:text-[15px] ${
                              isBonus ? "text-[#C8FF00]" : "text-white"
                            }`}
                          >
                            {row.title}
                          </div>
                          <div className="mt-0.5 text-xs text-zinc-400">{row.detail}</div>
                        </div>
                      </div>
                      <div className="pl-7 font-mono-tech text-sm font-semibold whitespace-nowrap text-zinc-300 sm:pl-0">
                        {row.value}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between gap-3 border-t border-white/12 bg-black px-6 py-5 sm:flex-row sm:items-center">
                <div className="font-mono-tech text-xs text-zinc-400">
                  СУММАРНАЯ ЦЕННОСТЬ ВСЕХ МОДУЛЕЙ И БОНУСОВ:{" "}
                  <span className="text-zinc-200 line-through">490 000 ₽</span>
                </div>
                <div className="font-mono-tech text-base font-bold text-[#C8FF00]">
                  ВАША ИНВЕСТИЦИЯ ЗА 30 ДНЕЙ ПОД КЛЮЧ: 150 000 ₽
                </div>
              </div>
            </div>

            {/* Pricing Cards (Flagship 30-Day + 48h Entry Sprint) */}
            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              {/* Flagship Card */}
              <div className="flagship-card flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-[#C8FF00] px-3 py-1 font-mono-tech text-[11px] font-extrabold tracking-wider text-black uppercase">
                      ФЛАГМАН · 30 ДНЕЙ ПОД КЛЮЧ
                    </span>
                    <span className="flex items-center gap-1.5 font-mono-tech text-xs text-[#C8FF00]">
                      <span className="dot-pulse-lime h-2 w-2 rounded-full bg-[#C8FF00]" />
                      Осталось 2 из 4 слотов
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-extrabold text-white sm:text-3xl">
                    Креативная стратегия и&nbsp;перформанс-сопровождение трафика
                  </h3>

                  <div className="mt-5 flex flex-wrap items-baseline gap-3">
                    <span className="font-mono-tech text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                      150 000 ₽
                    </span>
                    <span className="font-mono-tech text-sm text-zinc-400">/ 30 дней работы</span>
                  </div>

                  {/* Safe 50/50 Delayed Second Payment Box */}
                  <div className="mt-5 rounded-2xl border border-[#C8FF00]/30 bg-black/70 p-4">
                    <div className="flex items-center gap-2 font-mono-tech text-xs font-bold text-[#C8FF00]">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      <span>ДОСТУПЕН БЕЗОПАСНЫЙ ВХОД 50 / 50 (БЕЗ ПЕРЕПЛАТ)</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      Работаем впервые? Разбиваем на&nbsp;2&nbsp;этапа:{" "}
                      <span className="font-semibold text-white">75 000 ₽ на старте</span> (аудит,
                      правки посадки и&nbsp;первая матрица 3×3 за&nbsp;48ч) +{" "}
                      <span className="font-semibold text-white">75 000 ₽ на 14-й день</span>,
                      только когда вы вживую увидели скорость, связки и&nbsp;первые цифры
                      в&nbsp;кабинете.
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 text-sm text-zinc-200">
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                      <span>Первая боевая матрица 3×3 (9 креативов) уже через 48 часов</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                      <span>До 27–36 боевых креативов за месяц + Anti-Fatigue итерации за 24ч</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                      <span>Все 3 бонуса-инструмента (протокол байера, рерайт посадки, Angle Vault)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                      <span>Сервисная гарантия: пересборка матрицы 3×3 бесплатно, если не побили CTR</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <a
                    href={getTelegramLink(TG_MESSAGES.retainerSplit)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lime inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm"
                  >
                    <span>Зайти 50/50 (75 000 ₽ старт)</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={getTelegramLink(TG_MESSAGES.retainerFull)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
                  >
                    <span>Забронировать месяц целиком</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C8FF00]" />
                  </a>
                </div>
              </div>

              {/* Entry Test Sprint Card */}
              <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#0B0B0F] p-7 sm:p-9 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono-tech text-[11px] font-semibold text-zinc-300 uppercase">
                      ТЕСТОВЫЙ БОЕВОЙ СПРИНТ · 48 ЧАСОВ
                    </span>
                    <Clock className="h-4 w-4 text-zinc-400" />
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-white">
                    Спринт «Матрица 3×3 за&nbsp;48&nbsp;часов»
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2.5">
                    <span className="font-mono-tech text-3xl font-extrabold text-white sm:text-4xl">
                      49 000 ₽
                    </span>
                    <span className="font-mono-tech text-xs text-zinc-400">/ разовый спринт</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    Для тех, кто хочет проверить нашу скорость и&nbsp;силу гипотез на&nbsp;одном
                    боевом запуске перед заходом в&nbsp;месячный конвейер.
                  </p>

                  <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                      <span>15-минутный бриф без ТЗ + экспресс-аудит кабинета</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                      <span>9 готовых боевых креативов (3 угла боли × 3 формата) за 48ч</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                      <span>Чек-лист правок первого экрана посадки + протокол сплит-теста</span>
                    </li>
                  </ul>

                  <div className="mt-6 rounded-xl border border-white/10 bg-black/60 p-3.5 text-xs leading-relaxed text-zinc-300">
                    <span className="font-mono-tech font-bold text-[#C8FF00]">
                      100% ДЕПОЗИТНЫЙ ЗАЧЁТ:{" "}
                    </span>
                    при переходе на полное 30-дневное сопровождение в течение 7 дней после спринта
                    все <span className="font-semibold text-white">49 000 ₽</span> полностью
                    зачитываются в стоимость месяца.
                  </div>
                </div>

                <a
                  href={getTelegramLink(TG_MESSAGES.sprint48h)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white text-black px-6 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5 hover:bg-zinc-100"
                >
                  <span>Запустить спринт 3×3 за 48 часов</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 06: RISK REVERSAL GUARANTEE + QUALIFICATION FILTER
        ========================================================= */}
        <section id="guarantee" className="border-b border-white/10 bg-black py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Guarantee Banner */}
            <div className="rounded-3xl border border-[#C8FF00]/35 bg-gradient-to-br from-[#C8FF00]/[0.08] via-[#0B0B0E] to-black p-7 sm:p-12">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#C8FF00]/35 bg-black/80 px-3.5 py-1 font-mono-tech text-[11px] font-bold text-[#C8FF00]">
                    <ShieldCheck className="h-4 w-4" />
                    <span>06 // СЕРВИСНАЯ ГАРАНТИЯ С «ЗУБАМИ»</span>
                  </div>
                  <h2 className="mt-4 text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
                    Если первая матрица 3×3 не&nbsp;пробьёт ваш текущий лучший креатив по&nbsp;CTR —
                    мы&nbsp;бесплатно пересоберём и&nbsp;выпустим вторую матрицу 3×3 за&nbsp;свой
                    счёт.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    Никаких размытых обещаний «мы постараемся». Вы заливаете 9&nbsp;связок
                    по&nbsp;нашему одностраничному протоколу сплит-теста против вашего лучшего
                    контрольного объявления. Не&nbsp;побили контрольную метрику кликабельности —
                    следующая пачка из&nbsp;9&nbsp;новых гипотез выходит бесплатно.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/12 bg-black/85 p-6 lg:col-span-4">
                  <div className="font-mono-tech text-[11px] tracking-wider text-zinc-400 uppercase">
                    УСЛОВИЕ АКТИВАЦИИ ГАРАНТИИ
                  </div>
                  <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                    <li className="flex items-start gap-2">
                      <span className="font-mono-tech font-bold text-[#C8FF00]">01</span>
                      <span>Запуск матрицы по протоколу равномерного теста (без ручного перекоса бюджета)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-mono-tech font-bold text-[#C8FF00]">02</span>
                      <span>Наличие исторического контрольного креатива в том же кабинете для честного замера</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-mono-tech font-bold text-[#C8FF00]">03</span>
                      <span>Доступ к статистике открута по объявлениям на 5–7 день теста</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Position of Strength: Who fits / Who does NOT fit */}
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/12 bg-[#09090C] p-7">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-bold text-[#C8FF00] uppercase">
                  <Gauge className="h-4 w-4" />
                  <span>КОМУ СИСТЕМА ДАЁТ МАКСИМАЛЬНЫЙ РЫЧАГ</span>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-zinc-200">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                    <span>
                      Проектам с активным рекламным бюджетом от 300 000 ₽ до 10+ млн ₽/мес в Meta,
                      Telegram или РСЯ
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                    <span>
                      Онлайн-школам, сервисам, недвижимости, медицине, B2B, e-com и экспертным
                      Telegram-воронкам с твёрдым продуктом
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                    <span>
                      Собственникам и РОМам, которым нужен автономный партнёр по связкам, а не
                      очередной исполнитель под микроменеджмент
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-white/12 bg-[#09090C] p-7">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-bold text-zinc-400 uppercase">
                  <X className="h-4 w-4 text-zinc-500" />
                  <span>С КЕМ МЫ ЧЕСТНО НЕ СРАБОТАЕМСЯ</span>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-zinc-400">
                  <li className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600" />
                    <span>
                      Проекты без проверенного спроса с рекламным бюджетом 30–50 тыс. ₽ «на
                      последние деньги»
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600" />
                    <span>
                      Команды, где креативы утверждаются «по вкусу руководителя» в 7 кругов правок
                      вместо проверки цифрами аукциона
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600" />
                    <span>
                      Серые/запрещённые вертикали без реального продукта и ценности для конечного
                      клиента
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 07: FAQ + FAST-WIN 24H FREE TEARDOWN CTA
        ========================================================= */}
        <section id="faq" className="bg-[#050507] py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-[#C8FF00] uppercase">
                07 // ПРЯМЫЕ ОТВЕТЫ ДО СТАРТА
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
                Частые вопросы собственников и&nbsp;команд трафика
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion />
            </div>

            {/* Final Low-Friction Fast-Win Conversion Card */}
            <div className="mt-16 rounded-3xl border border-white/15 bg-black p-8 text-center shadow-[0_0_80px_-25px_rgba(200,255,0,0.2)] sm:p-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8FF00]/30 bg-[#C8FF00]/10 px-3.5 py-1 font-mono-tech text-[11px] font-bold text-[#C8FF00]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>БЕСПЛАТНЫЙ FAST WIN ЗА 24 ЧАСА</span>
              </div>

              <h2 className="mx-auto mt-5 max-w-2xl text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
                Пришлите 2–3 текущих креатива и&nbsp;ссылку на&nbsp;посадку — покажем, где
                вы&nbsp;теряете заявки
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                За&nbsp;24&nbsp;часа запишем конкретный разбор вашей связки и&nbsp;предложим
                3&nbsp;новых угла боли под тест. Без воды, менеджеров по&nbsp;продажам
                и&nbsp;навязчивых дожимов.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={getTelegramLink(TG_MESSAGES.freeAudit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lime inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-sm sm:w-auto sm:text-base"
                >
                  <span>Получить разбор связки в Telegram</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-5 font-mono-tech text-xs text-zinc-500">
                Резервный канал связи:{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#C8FF00]"
                >
                  написать в WhatsApp
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          MINIMAL ARCHITECTURAL FOOTER
      ========================================================= */}
      <footer className="border-t border-white/10 bg-black py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="flex items-center gap-1.5 text-lg font-extrabold tracking-tight text-white">
              <span className="tracking-[-0.04em]">ADLVR</span>
              <span className="text-[#C8FF00]">/</span>
              <span className="ml-1 font-mono-tech text-[11px] font-normal tracking-widest text-zinc-500 uppercase">
                adlvr.com
              </span>
            </div>
            <p className="mt-1.5 text-xs text-zinc-500">
              Креативная стратегия и перформанс-сопровождение платного трафика (Meta, Telegram, РСЯ).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a href="#position" className="transition-colors hover:text-white">
              Позиция
            </a>
            <a href="#matrix" className="transition-colors hover:text-white">
              Матрица 3×3
            </a>
            <a href="#system" className="transition-colors hover:text-white">
              30 дней под ключ
            </a>
            <a href="#offer" className="transition-colors hover:text-white">
              Стек и цена
            </a>
            <a
              href={getTelegramLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech font-semibold text-[#C8FF00] transition-opacity hover:opacity-80"
            >
              Telegram @d4nelss ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
