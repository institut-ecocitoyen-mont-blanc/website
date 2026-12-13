import type { Metadata } from "next";
import { Fraunces, Jost, Montserrat } from "next/font/google";
import { SITE_NAME } from "@/lib/seo";
import { FitLabels } from "@/v2/components/FitLabels";
import Footer from "@/v2/components/Footer";
import Header from "@/v2/components/Header";
import { cx } from "@/v2/cx";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT"],
  variable: "--font-fraunces",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});
const jost = Jost({ subsets: ["latin"], variable: "--font-jost" });

// The redesign is previewed here before it replaces the current site. It must
// stay out of search engines: no indexing, no canonical, no social card, and
// no entry in the sitemap. scripts/check-exported-seo.mjs enforces this on
// the exported pages.
export const metadata: Metadata = {
  title: {
    default: "Aperçu de la nouvelle version",
    template: `%s · aperçu | ${SITE_NAME}`,
  },
  description:
    "Aperçu de la nouvelle version du site de l’Institut écocitoyen du Pays du Mont-Blanc.",
  robots: { index: false, follow: false },
  alternates: null,
  openGraph: null,
  twitter: null,
};

export default function V2Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={`${fraunces.variable} ${montserrat.variable} ${jost.variable} ${cx("site")}`}
    >
      <Header />
      {children}
      <Footer />
      <FitLabels />
    </div>
  );
}
