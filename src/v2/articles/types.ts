import type { ComponentType } from "react";
import type { Theme } from "@/v2/nav";

export type DoorId = "air" | "eau" | "sols" | "sante" | "mesure";

export interface Door {
  id: DoorId;
  title: string;
  theme: Theme;
}

/** The five doors of Comprendre, in display order. */
export const DOORS: Door[] = [
  { id: "air", title: "Air", theme: "air" },
  { id: "eau", title: "Eau", theme: "eau" },
  { id: "sols", title: "Sols", theme: "sols" },
  { id: "sante", title: "Santé", theme: "sante" },
  { id: "mesure", title: "Lire une mesure", theme: "mesure" },
];

export const getDoor = (id: DoorId) => DOORS.find((door) => door.id === id)!;

/**
 * - `a-venir`: announced on the Comprendre page, no page of its own yet.
 * - `relecture`: readable under /v2, flagged as awaiting the Institut's
 *   scientific review.
 * - `publie`: reviewed and signed off.
 */
export type ArticleStatus = "a-venir" | "relecture" | "publie";

export interface ArticleMeta {
  /** Flat address: /v2/comprendre/<slug>. The door is a label, not a folder. */
  slug: string;
  door: DoorId;
  /** A question a resident would ask. */
  title: string;
  /** Two sentences that answer the title. Also the page description. */
  standfirst: string;
  /** Reading time in minutes, quiz excluded. */
  minutes: number;
  status: ArticleStatus;
  /** Day the figures and links were last checked, YYYY-MM-DD. */
  checked: string;
}

/** Address of an article. Articles link to each other with it. */
export const articleHref = (slug: string) => `/v2/comprendre/${slug}`;

export interface Article {
  meta: ArticleMeta;
  /** The article itself, built from the kit. Null until it is written. */
  Body: ComponentType | null;
}

export interface QuizQuestion {
  /** A situation to apply an idea to, not a definition to recite. */
  question: string;
  /** Wrong options are real misconceptions. */
  options: string[];
  /** Index of the right option. */
  answer: number;
  /** Why the right option is right, in one or two sentences. */
  why: string;
  /** Id of the section that explains it. */
  back?: string;
}

export interface SourceEntry {
  /** Publisher, then title. The title is the link. */
  publisher: string;
  title: string;
  href: string;
  /** Publication date or period, as free text. */
  date?: string;
  /** What was taken from it, when the title does not say. */
  note?: string;
}
