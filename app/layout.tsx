import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/lib/session";
import { ModaleConnexionProvider } from "@/lib/modaleConnexion";
import { PanierProvider } from "@/lib/panier";
import { StockProvider } from "@/lib/stock";
import { CommandesProvider } from "@/lib/commandes";
import NavbarConnectee from "@/components/navigation/NavbarConnectee";
import Footer from "@/components/navigation/Footer";
import Conteneur from "@/components/Conteneur";
import FabContactConnecte from "@/components/contact/FabContactConnecte";
import ModaleConnexion from "@/components/compte/ModaleConnexion";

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
        <SessionProvider>
          <StockProvider>
          <PanierProvider>
          <CommandesProvider>
          <ModaleConnexionProvider>
            <header className="mt-[52px]">
              <Conteneur><NavbarConnectee /></Conteneur>
            </header>

            <main>
              <Conteneur>{children}</Conteneur>
            </main>

            <Footer />

            <FabContactConnecte />
            <ModaleConnexion />
          </ModaleConnexionProvider>
          </CommandesProvider>
          </PanierProvider>
          </StockProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
