// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
// Regarde comme c'est propre avec l'alias @ :
import Header from "@/components/Header"; 

export const metadata: Metadata = {
  title: "PasTrèsNetflix",
  description: "Plateforme de streaming étudiante",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="bg-background-dark text-text-light antialiased min-h-screen flex flex-col">
        {/* Le Header est ici, il sera sur toutes les pages */}
        <Header />
        
        {/* Le main contient le contenu changeant (Page d'accueil, Catalogue...) */}
        <main className="flex-grow pt-20"> 
          {children}
        </main>
      </body>
    </html>
  );
}