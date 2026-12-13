import type { Metadata } from "next";
import { LegalPage } from "@/v2/components/LegalPage";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site de l’Institut écocitoyen du Pays du Mont-Blanc.",
};

export default function V2Mentions() {
  return <LegalPage slug="mentions-legales" title="Mentions légales" />;
}
