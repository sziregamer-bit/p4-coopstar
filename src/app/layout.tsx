import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Coopstar Express - Entregas e Moto Frete em São Paulo",
  description: "Especialistas em logística, moto frete, delivery corporativo e entregas rápidas na Grande São Paulo com mais de 9 anos de experiência.",
  keywords: "moto frete sp, entregas rápidas, delivery sp, logística expressa, motoboy são paulo",
  openGraph: {
    title: "Coopstar Express",
    description: "Soluções completas em logística expressa e moto frete.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.className} antialiased text-zinc-900 bg-white`}>
        {children}
      </body>
    </html>
  );
}
