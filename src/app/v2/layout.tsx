import type { Metadata } from "next";
import { Fraunces, Jost, Montserrat } from "next/font/google";
import { SITE_NAME } from "@/lib/seo";
import { FitLabels } from "@/v2/components/FitLabels";
import { fitLabels } from "@/v2/lib/fit-labels";
import Footer from "@/v2/components/Footer";
import Header from "@/v2/components/Header";
import { cx } from "@/v2/cx";
import { getAgenda } from "@/v2/lib/content";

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

const LABEL = `.${cx("lab")}`;
// Runs where it stands in the HTML, once the page content above it is parsed
// and before the first paint, so labels never show their unshaped box. It runs
// again when the fonts arrive, even if React has not started yet.
const SHAPE_LABELS = `(function(fit, selector) {
  fit(selector);
  if (document.fonts) document.fonts.ready.then(function() { fit(selector); });
})(${fitLabels.toString()}, ${JSON.stringify(LABEL)});`;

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
  const { upcoming, past } = getAgenda();
  const eventPaths = [...upcoming, ...past].map((event) => event.href);

  return (
    <div
      className={`${fraunces.variable} ${montserrat.variable} ${jost.variable} ${cx("site")}`}
    >
      <Header eventPaths={eventPaths} />
      {children}
      <script dangerouslySetInnerHTML={{ __html: SHAPE_LABELS }} />
      <Footer />
      <FitLabels selector={LABEL} />
    </div>
  );
}
