import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StoreSync from "@/components/StoreSync";
import InputManager from "@/components/InputManager";
import ToastContainer from "@/components/ui/ToastContainer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VersusController",
  description: "Offline Arcade Combat System",
  icons: {
    icon: '/versuscontroller_icono.png',
    shortcut: '/versuscontroller_icono.png',
    apple: '/versuscontroller_icono.png',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StoreSync />
        <InputManager />
        <ToastContainer />
        {children}
      </body>
    </html>
  );
}
