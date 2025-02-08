import type { Metadata } from "next";
import { Passero_One, Bubblegum_Sans } from "next/font/google";
import "./globals.css";
import { ScrollProvider } from "./context/ScrollContext";
import clsx from "clsx";
import { Header } from "./UI/layout/header";
import { ToastContainer } from "react-toastify";
import { Footer } from "./UI/layout/footer";

const bubble = Passero_One({
  variable: "--font-passero-one",
  subsets: ["latin"],
  weight: "400", // Passero One only has one weight (400)
});

export const metadata: Metadata = {
  title: "The Face Token – The face you make when you get rugged",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={clsx(bubble.className)}>
        <ScrollProvider>
          <Header />
          <ToastContainer />
          {children}
          <Footer />
        </ScrollProvider>
      </body>
    </html>
  );
}
