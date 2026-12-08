import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Masthead } from "@/components/layout/Masthead";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://frc9562.ca"),
  title: { default: "Royal Robotics | FRC Team 9562", template: "%s | Royal Robotics 9562" },
  description: "Bishop Reding Secondary School's FIRST Robotics Competition Team 9562, in Milton, Ontario.",
  keywords: ["robotics", "FIRST Robotics", "FRC", "Team 9562", "Bishop Reding", "Royal Robotics", "Milton"],
  authors: [{ name: "Royal Robotics Team 9562" }],
  creator: "Royal Robotics Team 9562",
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png" }],
    apple: { url: "/apple-icon.png", type: "image/png" },
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "Royal Robotics | FRC Team 9562",
    description: "Bishop Reding Secondary School's FIRST Robotics Competition team.",
    images: ["/images/home-page/hero-img.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121212",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${interTight.variable} ${inter.variable} ${jetbrains.variable}`}>
      <head>
        {/* Lets CSS hide reveal targets only when JS is running, so text never stays invisible. */}
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static one-liner
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body suppressHydrationWarning>
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-bone focus:px-4 focus:py-2 focus:text-ink"
          >
            Skip to content
          </a>
          <SmoothScroll />
          <Masthead />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
