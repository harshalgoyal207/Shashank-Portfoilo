import type { Metadata } from "next";
import { Oswald, Montserrat } from "next/font/google";
import "./globals.css";
import Layout from "@/components/Layout";
import Preloader from "@/components/Preloader";

const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Shashank Dandotiya | Cinematic Portfolio",
  description: "Professional Video Editor & Motion Designer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${oswald.variable} bg-black text-white font-sans antialiased overflow-x-hidden selection:bg-white selection:text-black`}>
        <Preloader />
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
