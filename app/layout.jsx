import { Inter, Merienda } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const merienda = Merienda({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-merienda",
});

export const metadata = {
  title: "Quote Generator",
  description: "A curated random quote generator with a polished, responsive UI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${merienda.variable}`}>{children}</body>
    </html>
  );
}
