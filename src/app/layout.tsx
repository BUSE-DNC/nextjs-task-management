import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Providers from "./providers";
import AuthGuard from "../components/AuthGuard";
import AppShell from "./AppShell"; // Yeni AppShell'i içeri aktardık
import "./globals.scss";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RTK Management App",
  description: "Advanced Management Application with Next.js and RTK",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        <Providers>
          <AuthGuard>
            <AppShell> {/* Tüm sayfaları sarmaladık */}
              {children}
            </AppShell>
          </AuthGuard>
        </Providers>
      </body>
    </html>
  );
}
