import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import FabContact from "@/components/contact/FabContact";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Comptoir Pro",
  description: "Commandez vos équipements et consommables de restauration",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={dmSans.variable}>
      <body className="bg-bordure">
        <header className="mt-[52px] flex justify-center">
          <Navbar profil="visiteur" nbArticles={0} />
        </header>

        <main className="w-[1312px] mx-auto mt-[78px] flex flex-col gap-8">
          {children}
        </main>

        <div className="mt-16">
          <Footer />
        </div>

        <FabContact connecte={false} />
      </body>
    </html>
  );
}
