import type { Metadata } from "next";
import { Inter, Noto_Serif, Playfair_Display } from "next/font/google";
import { ShopProvider } from "@/components/ShopProvider";
import "./globals.css";
import { getSite } from "@/lib/catalog";

const playfairDisplay = Playfair_Display({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const notoSerif = Noto_Serif({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-accent",
  display: "swap",
});

const site = getSite();

export const metadata: Metadata = {
  title: site.name,
  description: `${site.name} — traditional Indian fashion, anarkali suit sets, lehenga cholis, sarees, shararas, and festive ethnic wear.`,
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "32x32" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${notoSerif.variable} ${inter.variable}`}
    >
      <body>
        <ShopProvider>{children}</ShopProvider>
      </body>
    </html>
  );
}
