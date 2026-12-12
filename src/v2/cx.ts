import styles from "./v2.module.css";

/**
 * Maps space-separated class names to their scoped CSS-module names.
 * An unknown name throws, so a typo fails the build instead of shipping an
 * unstyled element.
 */
export function cx(...names: (string | false | null | undefined)[]): string {
  return names
    .flatMap((name) => (name ? name.split(/\s+/) : []))
    .filter(Boolean)
    .map((name) => {
      const scoped = styles[name];
      if (!scoped) throw new Error(`Unknown v2 class name: ${name}`);
      return scoped;
    })
    .join(" ");
}
