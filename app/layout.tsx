import type { Metadata } from "next";
import { JetBrains_Mono, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const pixelify = Pixelify_Sans({
  weight: ["400", "500", "600", "700"],
  variable: "--font-pixelify",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["500", "700"],
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DANGODOKI — Indie Anime & Creator Hub",
  description:
    "DANGODOKI is a user-uploaded indie anime and creator hub for streaming, manga, art, shorts, and creator shop drops.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${pixelify.variable} ${jetbrainsMono.variable} dark h-full bg-void`}
    >
      <body className="min-h-full flex flex-col bg-void font-sans text-[#F0F6F7]">
        {children}
      </body>
    </html>
  );
}
