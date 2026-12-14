import type { PosterContent } from "@/v2/components/Poster";
import { PAGES } from "@/v2/nav";

/**
 * Recurring meetings, written in code as announced in the CMS pages they link
 * to. Update them when those pages change.
 */
export interface Recurring {
  when: string;
  title: string;
  text: string;
  href: string;
}

export const PERMANENCE: Recurring = {
  when: "Chaque mercredi",
  title: "Permanence de l’Institut",
  text: "De 10h à 17h au local Pep’s, 21 avenue Joseph Thoret à Passy. Horaires modulables selon vos demandes.",
  href: PAGES.permanence,
};

export const MARDIS: Recurring = {
  when: "Premier mardi du mois",
  title: "Les Mardis de l’Institut",
  text: "Un cycle de conférences mensuelles sur la qualité de l’air et les pollutions, au Mountain Store de Passy. Gratuit, sans inscription.",
  href: PAGES.mardis,
};

/** The permanence as a poster, for when no dated event is coming up. */
export const PERMANENCE_POSTER: PosterContent = {
  href: PERMANENCE.href,
  kind: "Permanence",
  title: "Venez nous rencontrer",
  series: null,
  theme: "air",
  photo: "meeting",
  when: [PERMANENCE.when, "de 10h à 17h"],
  place: "Local Pep’s à Passy",
  past: false,
};
