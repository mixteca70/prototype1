import type { Metadata } from "next";
import { QueryProvider } from "@/components/providers/QueryProvider";
import BottomNav from "@/components/layout/BottomNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alpha-Navigator | 가치 투자 보조",
  description: "중장기 가치 투자자를 위한 데이터 기반 의사결정 보조 도구",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark">
      <body className="min-h-dvh flex flex-col">
        <QueryProvider>
          <main className="flex-1 pb-20 overflow-auto">
            {children}
          </main>
          <BottomNav />
        </QueryProvider>
      </body>
    </html>
  );
}
