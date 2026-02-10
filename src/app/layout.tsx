import { GeistSans } from 'geist/font/sans';
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={GeistSans.variable} suppressHydrationWarning>
      {/* On ajoute la classe bg-grain ici pour qu'elle soit globale et fixe */}
      <body className="antialiased font-sans bg-grain">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}