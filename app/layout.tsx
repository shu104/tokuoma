import type { Metadata, Viewport } from "next";
import "@fontsource/dela-gothic-one";
import "@fontsource/zen-kaku-gothic-new/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "特おま(オフライン)",
  description: "全キャラから5体ずつ抽選し、3体と出す順番を選んで同時に開示する2人用アプリ",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
