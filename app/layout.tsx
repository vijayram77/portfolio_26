import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Vijay Ram — Full Stack Developer",
  description:
    "Portfolio of Vijay Ram Yathagiri — full stack developer building thoughtful web experiences and useful products.",
  metadataBase: new URL("https://vijayram.vercel.app"),
  openGraph: {
    title: "Vijay Ram — Full Stack Developer",
    description: "Building thoughtful web experiences and useful products.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
