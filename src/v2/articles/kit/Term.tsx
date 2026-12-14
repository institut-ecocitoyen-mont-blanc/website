import type { ReactNode } from "react";
import { GLOSSARY, glossaryHref, type GlossaryId } from "../glossary";
import { TermTip } from "./TermTip";

/**
 * A word with its definition one tap away, so the sentence stays short. The
 * definition comes from the glossary: `id` names the entry, and the bubble
 * links to it.
 */
export function Term({
  id,
  children,
}: {
  id: GlossaryId;
  children: ReactNode;
}) {
  return (
    <TermTip def={GLOSSARY[id].def} href={glossaryHref(id)}>
      {children}
    </TermTip>
  );
}
