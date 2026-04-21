import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "神秘塔罗 - 探索命运的奥秘",
  description: "通过神秘的塔罗牌占卜，聆听灵魂的低语，探索命运的奥秘。支持AI智能解读，78张塔罗牌完整图鉴。",
  keywords: ["塔罗牌", "占卜", "神秘学", "AI占卜", "命运", "塔罗", "Tarot"],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "神秘塔罗 - 探索命运的奥秘",
    description: "通过神秘的塔罗牌占卜，聆听灵魂的低语，探索命运的奥秘。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
