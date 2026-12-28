export const TELEGRAM_HANDLE = "d4nelss";
export const TELEGRAM_BASE = `https://t.me/${TELEGRAM_HANDLE}`;
export const WHATSAPP_URL = "https://wa.me/15878835749";

export function getTelegramLink(prefillText?: string): string {
  if (!prefillText) return TELEGRAM_BASE;
  return `${TELEGRAM_BASE}?text=${encodeURIComponent(prefillText)}`;
}

export const TG_MESSAGES = {
  freeAudit:
    "Привет! Хочу бесплатный разбор связки за 24 часа: скину 2–3 текущих креатива и ссылку на посадку, чтобы найти точки слива CTR и конверсии.",
  retainerFull:
    "Привет! Хочу обсудить слот на 30-дневное перформанс-сопровождение ADLVR (150 000 ₽ / мес — конвейер связок под ключ).",
  retainerSplit:
    "Привет! Интересует 30-дневное сопровождение ADLVR в формате безопасного входа 50/50 (75 000 ₽ Этап 1 со стартом за 48ч + 75 000 ₽ на 14-й день).",
  sprint48h:
    "Привет! Хочу запустить Боевой Спринт «Матрица 3×3 за 48 часов» (49 000 ₽ с возможностью зачёта в месячное сопровождение).",
};
