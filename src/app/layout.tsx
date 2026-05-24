import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Bracelet Bros 🌈",
  description: "Custom handmade bracelets — pick your colors, beads & style!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="text-center py-6 text-sm text-gray-500 bg-white/60 border-t border-pink-100">
            Made with 💖 by Cole Hershenfield
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
