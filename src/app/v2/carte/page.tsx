import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import CarteClient from "@/app/(front)/carte/CarteClient";
import { labelProps } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import {
  fetchAllPollutionSites,
  type PollutionSite,
  type UnmappedPollutionSite,
} from "@/lib/google-sheets";
import { ATLAS_PRESETS, atlasHref, PAGES } from "@/v2/nav";

export const metadata: Metadata = {
  title: "L’inventaire participatif",
  description:
    "Les sources potentielles de pollution recensées au Pays du Mont-Blanc avec les habitants, à filtrer par activité et par milieu.",
};

const FORM = "https://forms.gle/oUp7WnxcNppePk5PA";

// The inventory map of the current site, under the preview's header. Only the bar is new.
export default async function V2Carte() {
  let sites: PollutionSite[] = [];
  let unmappedSites: UnmappedPollutionSite[] = [];
  let lastUpdated: string | null = null;
  let dataError = false;

  try {
    const result = await fetchAllPollutionSites();
    if (result.sites.length === 0 && result.unmappedSites.length === 0) {
      throw new Error("The pollution inventory is empty");
    }
    ({ sites, unmappedSites, lastUpdated } = result);
  } catch (error) {
    // As on /carte: an empty map would stay online until the next build, so
    // fail the build and keep the previous deployment.
    if (process.env.NODE_ENV === "production") throw error;
    dataError = true;
    console.error("[v2] Unable to load the pollution inventory", error);
  }

  return (
    <main id="contenu" tabIndex={-1} className={cx("atl")} data-t="cartes">
      <div className={cx("atl__bar type")}>
        <h1>
          <span className={cx("lab lab--serif")} {...labelProps(-2)}>
            L’inventaire participatif
          </span>
        </h1>
        <p className={cx("atl__note")}>
          L’inventaire est en construction. Un lieu manque&nbsp;?{" "}
          <a href={FORM} target="_blank" rel="noopener noreferrer">
            Signalez-le
          </a>
          .
        </p>
        <p className={cx("atl__more")}>
          <Link href={atlasHref(ATLAS_PRESETS.sources)}>
            Avec les autres couches de l’atlas
          </Link>
          <Link href={PAGES.inventaire}>Le projet</Link>
        </p>
      </div>
      <div className={cx("atl__frame")}>
        <Suspense
          fallback={
            // Reserve room for the 48px toolbar, 24px gap and 600px map.
            <div role="status" className={cx("atl__wait")}>
              Chargement de la carte…
            </div>
          }
        >
          <CarteClient
            sites={sites}
            unmappedSites={unmappedSites}
            lastUpdated={lastUpdated}
            dataError={dataError}
          />
        </Suspense>
      </div>
    </main>
  );
}
