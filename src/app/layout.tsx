import type React from "react";
import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { RealtimeProvider } from "@/lib/realtime-context";

export const metadata: Metadata = {
  title: "Delivery Dispatcher MVP",
  description: "Real-time delivery management system",
  generator: "v0.app",
};

const cairo = Cairo({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="rtl">
      <body className={`font-sans ${cairo.className}`}>
        <RealtimeProvider>{children}</RealtimeProvider>
      </body>
    </html>
  );
}
