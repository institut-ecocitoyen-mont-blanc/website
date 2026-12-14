import type { Metadata } from "next";
import Link from "next/link";
import AtlasClient from "@/atlas/AtlasClient";
import AtlasShortcuts from "@/v2/components/AtlasShortcuts";
import { labelProps } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { ROUTES } from "@/v2/nav";

export const metadata: Metadata = {
  title: "Cartes et données",
  description:
    "L’atlas environnemental du Pays du Mont-Blanc : l’inventaire participatif, la qualité de l’air et les données publiques sur l’eau, à superposer.",
};

// The tab opens the existing atlas directly. Only the shortcuts are new.
export default function V2Atlas() {
  return (
    <main id="contenu" tabIndex={-1} className={cx("atl")} data-t="cartes">
      <div className={cx("atl__bar type")}>
        <h1>
          <span className={cx("lab lab--serif")} {...labelProps(-2)}>
            Cartes et données
          </span>
        </h1>
        <AtlasShortcuts />
        <p className={cx("atl__more")}>
          <Link href={ROUTES.carte}>L’inventaire seul, avec ses filtres</Link>
        </p>
      </div>
      <div className={cx("atl__frame")}>
        <AtlasClient />
      </div>
    </main>
  );
}
