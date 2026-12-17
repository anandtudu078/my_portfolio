import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AiAssistant from "@/components/ai-assistant";
import CommandMenu from "@/components/command-menu";
import Navbar from "@/components/navbar";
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
  title: "Anand Tudu — Full-Stack & AI Systems Engineer",
  description:
    "Portfolio of Anand Tudu, a full-stack and AI systems engineer and Computer Science student at BIT Sindri.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#09090B] text-zinc-100">
        <Navbar />
        <CommandMenu />
        {children}
        <AiAssistant />
      </body>
    </html>
  );
}
