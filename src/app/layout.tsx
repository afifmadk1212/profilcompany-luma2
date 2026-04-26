import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Maju Konstruksi | Jasa Kontraktor Profesional Indonesia",
  description: "Maju Konstruksi menyediakan jasa kontraktor bangunan, renovasi, dan desain interior profesional dengan standar kualitas tinggi di Indonesia.",
  keywords: ["kontraktor jambi", "jasa konstruksi", "bangun rumah", "renovasi kantor", "kontraktor indonesia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-white text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
