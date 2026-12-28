import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://adlvr.com"),
  title: "ADLVR — Креативная стратегия и конвейер рекламных связок под ключ",
  description:
    "30 дней комплексной работы по креативной стратегии и производству рекламных связок для Meta, Telegram и РСЯ без ТЗ. Первая боевая матрица 3×3 за 48 часов, до 36 связок в месяц и сервисная гарантия пробития CTR.",
  keywords: [
    "креативный стратег",
    "креативная стратегия",
    "рекламные связки",
    "выгорание рекламы",
    "снижение цены заявки",
    "креативы Meta Ads",
    "Telegram Ads",
    "РСЯ креативы",
    "ADLVR",
  ],
  openGraph: {
    title: "ADLVR — Креативная стратегия и перформанс-сопровождение трафика",
    description:
      "Останавливаем выгорание рекламы и снижаем цену заявки без ТЗ. Первая матрица 3×3 (9 креативов) уже через 48 часов.",
    url: "https://adlvr.com",
    siteName: "ADLVR",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ADLVR — Креативная стратегия и конвейер рекламных связок",
    description:
      "15-минутный бриф → первая боевая матрица 3×3 через 48 часов. До 36 связок за месяц для Meta, Telegram и РСЯ.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-black text-white antialiased selection:bg-[#C8FF00] selection:text-black">
        {children}
      </body>
    </html>
  );
}
