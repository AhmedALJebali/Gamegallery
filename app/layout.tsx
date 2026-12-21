import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { themeScript } from "@/lib/themeScript";
import Footer from "./components/layout/footer/Footer";
import NavBar from "./components/layout/navbar/NavBar";
import SubscribeSection from "./components/layout/subscribe/SubscribeSection";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GameGallery",
  description: "Trending games, game development services, our team, news and more.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${poppins.className} antialiased`}>
        <NavBar />
        {children}
        <SubscribeSection />
        <Footer />
      </body>
    </html>
  );
}
