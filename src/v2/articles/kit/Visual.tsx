import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { Brush, Camera, DraftingCompass } from "lucide-react";
import { fr } from "@/v2/lib/typo";
import { Animated } from "./Animated";
import { ax } from "./ax";
import { typeset } from "./typeset";

const KINDS = {
  photo: { label: "Photo à fournir", Icon: Camera },
  illustration: { label: "Illustration à fournir", Icon: Brush },
  schema: { label: "Schéma à dessiner", Icon: DraftingCompass },
} as const;

export type VisualKind = keyof typeof KINDS;

export type VisualImage = {
  /** Path under `public/`, e.g. `/images/articles/station-passy.jpg`. */
  src: string;
  alt: string;
  /** Who made it and under which licence: « Photo : Atmo Auvergne-Rhône-Alpes ». */
  credit: string;
  width: number;
  height: number;
};

/**
 * A photo, an illustration or a drawn diagram. Until `image` or `drawing`
 * exists, the block holds its place and says what is needed, so the request
 * stays visible on the page. Adding one of them is the only change to make
 * when the picture arrives.
 */
export function Visual({
  kind = "photo",
  need,
  caption,
  from,
  ratio = "3 / 2",
  image,
  drawing,
  animated = false,
  credit = "Schéma réalisé pour cet article.",
}: {
  kind?: VisualKind;
  /** What the picture must show, precisely enough to brief whoever makes it. */
  need: string;
  /** The caption the reader will see under the picture. */
  caption: ReactNode;
  /** Who could provide it, when there is a lead. */
  from?: string;
  /** Shape of the frame. A picture that arrives keeps its own proportions. */
  ratio?: "16 / 9" | "3 / 2" | "4 / 3" | "1 / 1";
  image?: VisualImage;
  /** An SVG diagram drawn in code, from the article's folder. */
  drawing?: ReactNode;
  /** The drawing moves: it plays on screen, with a button to stop it. */
  animated?: boolean;
  /** Who made the drawing, and after which source. */
  credit?: string;
}) {
  if (drawing) {
    return (
      <figure className={ax("visual")}>
        <div className={ax("visual__drawing")}>
          {animated ? <Animated>{drawing}</Animated> : drawing}
        </div>
        <figcaption className={ax("cap")}>
          {typeset(caption)} <span>{fr(credit)}</span>
        </figcaption>
      </figure>
    );
  }

  if (image) {
    return (
      <figure className={ax("visual")}>
        <Image
          className={ax("visual__img")}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(max-width: 820px) 100vw, 760px"
        />
        <figcaption className={ax("cap")}>
          {typeset(caption)} <span>{fr(image.credit)}</span>
        </figcaption>
      </figure>
    );
  }

  const { label, Icon } = KINDS[kind];
  return (
    <figure className={ax("visual")} data-visual-needed={kind}>
      <div
        className={ax("visual__todo")}
        style={{ "--ratio": ratio } as CSSProperties}
      >
        <Icon aria-hidden="true" size={30} strokeWidth={1.8} />
        <b>{label}</b>
        <p>{fr(need)}</p>
        {from && <small>{fr(`Piste : ${from}`)}</small>}
      </div>
      <figcaption className={ax("cap")}>
        <i>Légende prévue.</i> {typeset(caption)}
      </figcaption>
    </figure>
  );
}
