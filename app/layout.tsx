import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hermanus Ward Sacrament Meetings",
  description: "Browse sacrament meeting schedules and agendas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <Suspense
          fallback={
            <header className="min-h-[78px] bg-slate-900 text-white">
              <div className="mx-auto max-w-5xl px-6 py-4">
                <p className="font-bold">Hermanus Ward Sacrament Meetings</p>
              </div>
            </header>
          }
        >
          <Header />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
