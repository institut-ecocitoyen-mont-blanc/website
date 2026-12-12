import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import { fr } from "@/v2/lib/typo";

/**
 * Applies French spacing to every piece of text in a tree, so article prose
 * can be written with plain spaces. Text passed as a string prop (a quiz
 * question, a definition) is spaced by the component that renders it.
 */
export function typeset(node: ReactNode): ReactNode {
  if (typeof node === "string") return fr(node);
  if (Array.isArray(node)) return Children.map(node, typeset);
  if (isValidElement<{ children?: ReactNode }>(node)) {
    const { children } = node.props;
    if (children === undefined || typeof children === "function") return node;
    return cloneElement(node, undefined, typeset(children));
  }
  return node;
}
