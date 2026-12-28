import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://adlvr.com"),
  title: "ADLVR — Креативная стратегия и рекламные связки под ключ",
  description:
    "30 дней комплексной работы по креативной стратегии и выпуску рекламных связок для Meta, Telegram и РСЯ без ТЗ. Первая матрица 3×3 через 48 часов, до 36 креативов в месяц и защита от выгорания рекламы.",
  openGraph: {
    title: "ADLVR — Креативная стратегия и перформанс-сопровождение трафика",
    description:
      "Реклама, которая приносит заявки, а не выгорает. Первая матрица 3×3 через 48 часов без вашего ТЗ.",
    url: "https://adlvr.com",
    siteName: "ADLVR",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ADLVR — Креативная стратегия и рекламные связки под ключ",
    description:
      "15 минут на бриф → первая матрица 3×3 через 48 часов. До 36 связок за месяц для Meta, Telegram и РСЯ.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={onest.variable}>
      <body className="min-h-screen bg-white text-[#1D1D1F] antialiased selection:bg-[#C8FF00] selection:text-[#1D1D1F]">
        {children}
      </body>
    </html>
  );
}
