import "./globals.css";
import { Outfit, Trocchi } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit"
});

const trocchi = Trocchi({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-trocchi"
});

export const metadata = {
  title: "Cafe Passport",
  description: "Find the cafes worth the detour."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${trocchi.variable}`}>{children}</body>
    </html>
  );
}
