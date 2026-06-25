import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChatMem — генератор мем-видео переписок",
  description:
    "Создавай видео-переписки в стиле Telegram с озвучкой для Instagram Reels",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
