import { Geist } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteSchema } from "@/components/seo";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={geist.className}>
      {/* ColorZilla can add cz-shortcut-listen to the body before hydration. */}
      <body suppressHydrationWarning={process.env.NODE_ENV === "development"}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteSchema />
        <Header />
        <main id="main" className="shell">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
