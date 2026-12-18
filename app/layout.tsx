import type { Metadata } from "next";
import { Arimo, Inter, Jost, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import Footer from "./components/footer";
import { MotionProvider } from "./components/motion";
import SmoothScroll from "./components/smooth-scroll";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

// Only used on the typography slides of the case studies.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["700"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["700"] });
// Free stand-ins for Helvetica LT Std and Futura PT.
const arimo = Arimo({ variable: "--font-arimo", subsets: ["latin"], weight: ["400", "700"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: {
    default: "Masayu Heppy Sharhana — UI/UX Designer",
    template: "%s — Masayu Heppy Sharhana",
  },
  description:
    "Portfolio of Masayu Heppy Sharhana, UI/UX and product designer at Citilink Indonesia based in Jakarta.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${poppins.variable} ${arimo.variable} ${jost.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col font-sans">
        <MotionProvider>
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
        <SmoothScroll />
      </body>
    </html>
  );
}
