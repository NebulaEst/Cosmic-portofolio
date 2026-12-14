import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { CosmicBackdrop } from "@/components/three/ThreeSceneMount";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPortfolioData } from "@/lib/portfolio";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  title: "RAFLY. — Rafly Al Razaq | Backend-Focused Full Stack Developer",
  description:
    "Portfolio of Rafly Al Razaq, a Backend-Focused Full Stack Developer specializing in scalable applications, REST APIs, and microservices architecture.",
};

export default async function RootLayout({ children }) {
  const portfolio = await getPortfolioData();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-abyss text-comet font-body antialiased overflow-x-hidden flex flex-col min-h-screen">
        <LanguageProvider>
          <CosmicBackdrop />
          <Navbar />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer profile={portfolio.profile} />
        </LanguageProvider>
      </body>
    </html>
  );
}
