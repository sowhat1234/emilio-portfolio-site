import "./globals.css";
import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Footer from "@/components/footer";
import Header from "@/components/header";
import LanguageProvider from "@/context/language-context";
import { SITE_URL } from "@/lib/content";

const rubik = Rubik({ subsets: ["latin", "hebrew"] });

const title = "Emil Gutsan | Technical Support Engineer Tier 3 | AI-Assisted Support";
const description =
  "Tier 3 Technical Support Engineer with 2 years at Essence Group. Root-cause analysis, Azure and DataDog monitoring, and AI-assisted support with ChatGPT, Claude and Gemini.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: { title, description, url: SITE_URL, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${rubik.className} bg-ink text-body antialiased`}>
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
          <Toaster position="top-center" />
        </LanguageProvider>
      </body>
    </html>
  );
}
