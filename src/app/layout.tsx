import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "We Commerce AI",
    template: "%s | We Commerce AI",
  },
  description:
    "AI-powered multivendor dropshipping e-commerce platform. Sylhety Bazar is the first reseller.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <header className="border-b">
            <div className="container mx-auto px-4 h-14 flex items-center justify-between">
              <a href="/" className="font-semibold text-lg tracking-tight">
                We Commerce AI
              </a>
              <nav className="flex items-center gap-4 text-sm">
                <a href="/products" className="hover:underline">
                  Products
                </a>
                <a href="/store/sylhety-bazar" className="hover:underline">
                  Sylhety Bazar
                </a>
                <a href="/dashboard" className="hover:underline">
                  Dashboard
                </a>
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t py-6 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} We Commerce AI · Built for AI-assisted development
          </footer>
        </div>
      </body>
    </html>
  );
}
