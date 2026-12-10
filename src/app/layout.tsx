import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Background } from "@/components/layout/Background";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { JsonLd } from "@/components/ui/JsonLd";
import { ORGANISATION } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://company.sundram.tech"),
  title: {
    default: "SUN-DRAM Technologies — Creators of FLINT",
    template: "%s — SUN-DRAM Technologies",
  },
  description:
    "SUN-DRAM Technologies builds FLINT and FLINT AI DB: describe the work in plain language and turn operational data into schedules, assignments and reports your team can check.",
  applicationName: "SUN-DRAM Technologies",
  authors: [{ name: "SUN-DRAM Technologies", url: "https://company.sundram.tech/about" }],
  creator: "SUN-DRAM Technologies",
  publisher: "SUN-DRAM Technologies",
  keywords: ["FLINT", "FLINT AI DB", "SUN-DRAM Technologies", "operational reporting", "scheduling software", "allocation planning", "plain-language database", "prompt-based ERP", "PQC database"],
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "SUN-DRAM Technologies",
    type: "website",
    locale: "en_IN",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "SUN-DRAM Technologies, creators of FLINT and FLINT AI DB" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

const THEME_BEFORE_PAINT =
  "try{if(sessionStorage.getItem('sundram-theme')==='light')document.documentElement.setAttribute('data-theme','light')}catch(e){}";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Before the first paint, so a reload during a visit in the bright theme shows no dark flash. A new visit opens dark. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BEFORE_PAINT }} />
      </head>
      <body className="flex min-h-full flex-col bg-black text-white">
        <JsonLd data={ORGANISATION} />
        <MotionProvider>
          <Background />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
