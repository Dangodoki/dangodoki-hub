import type { Metadata } from "next";
import { Chakra_Petch, Pixelify_Sans, Special_Elite } from "next/font/google";
import { SiteGrungeDefs } from "@/components/SiteGrungeDefs";
import "./globals.css";

const pixelify = Pixelify_Sans({
  weight: ["400", "500", "600", "700"],
  variable: "--font-pixelify",
  subsets: ["latin"],
});

const chakraPetch = Chakra_Petch({
  weight: ["400", "500", "600", "700"],
  variable: "--font-chakra-petch",
  subsets: ["latin"],
});

const specialElite = Special_Elite({
  weight: ["400"],
  variable: "--font-special-elite",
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
      className={`${pixelify.variable} ${chakraPetch.variable} ${specialElite.variable} dark h-full bg-void`}
    >
      <body className="min-h-full flex flex-col bg-void font-sans text-[#F0F6F7]">
        <SiteGrungeDefs />
        {children}
      </body>
    </html>
  );
}
