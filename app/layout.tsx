import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Seba BM | Links",
  description: "Links de Sebastián Benavides (sebabm): portafolio e Instagram.",
  icons: {
    icon: "/favicon_2.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="aurora" aria-hidden="true">
            <div className="aurora__field aurora__field--1" />
            <div className="aurora__field aurora__field--2" />
            <div className="aurora__field aurora__field--3" />
            <div className="aurora__grid" />
            <div className="aurora__grain" />
          </div>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
