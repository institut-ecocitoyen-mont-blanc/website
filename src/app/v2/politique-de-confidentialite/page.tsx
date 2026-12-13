import type { Metadata } from "next";
import { LegalPage } from "@/v2/components/LegalPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment le site de l’Institut écocitoyen du Pays du Mont-Blanc traite les données personnelles.",
};

export default function V2Confidentialite() {
  return (
    <LegalPage
      slug="politique-de-confidentialite"
      title="Politique de confidentialité"
    />
  );
}
