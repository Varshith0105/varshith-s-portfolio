import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { Preloader } from "@/components/layout/Preloader";
import { SITE } from "@/data/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — AI Engineer, Builder & Explorer`,
    template: `%s · ${SITE.name}`,
  },
  description:
    "Personal portfolio of Varshith Julakanti — AI Engineer specializing in Generative AI, Agentic AI, Multi-Agent Systems, and Machine Learning.",
  keywords: [
    "Varshith Julakanti",
    "AI Engineer",
    "Generative AI",
    "Agentic AI",
    "Machine Learning",
    "LangGraph",
    "VIT-AP",
    "Portfolio",
  ],
  authors: [{ name: SITE.name, url: SITE.github }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — AI Engineer, Builder & Explorer`,
    description:
      "AI Engineer building intelligent systems across Generative AI, Agentic AI, and Machine Learning.",
    images: [
      {
        url: SITE.portraitPath,
        width: 1200,
        height: 1080,
        alt: "Varshith Julakanti graphite portrait illustration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — AI Engineer, Builder & Explorer`,
    description:
      "AI Engineer building intelligent systems across Generative AI, Agentic AI, and Machine Learning.",
    images: [SITE.portraitPath],
  },
  verification: {
  google: "eu_g53DZNooB_YAmvdwqVkv-UWJIr8WimU7h01ulGfU",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    sameAs: [SITE.github, SITE.linkedin],
    jobTitle: "AI Engineer",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "VIT-AP University",
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Generative AI",
      "Agentic AI",
      "Machine Learning",
      "LangGraph",
      "PyTorch",
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen bg-[#f5f1ea] text-[#1a1816] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Preloader />
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
