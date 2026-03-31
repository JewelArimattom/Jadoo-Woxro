import type { Metadata } from "next";
import { Poppins, Roboto, Open_Sans, Volkhov, Montserrat } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400"],
});

const volkhov = Volkhov({
  variable: "--font-volkhov",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Jadoo - Travel Agency",
  description: "Book your trip in minutes, get full control for much longer. Find the best destinations and the most popular experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${openSans.variable} ${roboto.variable} ${volkhov.variable} ${montserrat.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-poppins)]">{children}</body>
    </html>
  );
}
