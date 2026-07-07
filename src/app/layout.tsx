import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BottomNav } from "@/components/bottom-nav";
import { CartProvider } from "@/features/cart/cart-context";
import { CartDrawer } from "@/features/cart/cart-drawer";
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
  title: {
    default: "Livraison Marrakech | Restaurants, Pharmacies et Courses",
    template: "%s | Livraison Marrakech",
  },
  description:
    "Commande rapide depuis les meilleurs restaurants, pharmacies et magasins à Marrakech via WhatsApp.",
  keywords: [
    "livraison Marrakech",
    "livreur Marrakech",
    "livraison restaurant Marrakech",
    "livraison pharmacie Marrakech",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-900">
        <CartProvider>
          <div className="flex min-h-screen flex-col lg:pb-0 pb-20">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <CartDrawer />
            <BottomNav />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
