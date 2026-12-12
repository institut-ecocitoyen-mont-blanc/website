import ancienAtelier from "./ancien-atelier";
import chauffageAuBois from "./chauffage-au-bois";
import particulesFines from "./particules-fines";
import pfas from "./pfas";
import picDePollution from "./pic-de-pollution";
import pollutionAirSante from "./pollution-air-sante";
import riviereLacRobinet from "./riviere-lac-robinet";
import seuils from "./seuils";
import type { Article, DoorId } from "./types";

/** Every article of Comprendre, in the order its door lists them. */
export const ARTICLES: Article[] = [
  particulesFines,
  chauffageAuBois,
  riviereLacRobinet,
  pfas,
  ancienAtelier,
  pollutionAirSante,
  picDePollution,
  seuils,
];

/** An article has a page once it is written, reviewed or not. */
export const isReadable = (article: Article) =>
  article.Body !== null && article.meta.status !== "a-venir";

export const getArticle = (slug: string) =>
  ARTICLES.find((article) => article.meta.slug === slug);

export const articlesOfDoor = (door: DoorId) =>
  ARTICLES.filter((article) => article.meta.door === door);

/** Reading paths offered on the Comprendre page: three articles, in order. */
export const PATHS: {
  title: string;
  door: DoorId;
  description: string;
  steps: string[];
}[] = [
  {
    title: "Je débute",
    door: "air",
    description: "Trois articles pour poser les bases.",
    steps: ["particules-fines", "pollution-air-sante", "seuils"],
  },
  {
    title: "L’hiver dans la vallée",
    door: "sante",
    description:
      "Chauffage au bois, pics de pollution : la saison des particules.",
    steps: ["chauffage-au-bois", "pic-de-pollution", "particules-fines"],
  },
  {
    title: "Mon eau",
    door: "eau",
    description: "De la rivière au robinet.",
    steps: ["riviere-lac-robinet", "pfas", "seuils"],
  },
];

/** What to read after an article: the next step of the first path it is on. */
export function nextInPath(slug: string): Article | undefined {
  for (const path of PATHS) {
    const index = path.steps.indexOf(slug);
    if (index === -1 || index === path.steps.length - 1) continue;
    const next = getArticle(path.steps[index + 1]);
    if (next && isReadable(next)) return next;
  }
  return undefined;
}
