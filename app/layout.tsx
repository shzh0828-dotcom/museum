import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "馆见｜值得专程的博物馆指南",
  description: "可信、好懂的博物馆与展览指南，帮你决定去哪、看什么、怎么逛。",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
