import styles from "./article.module.css";

/**
 * Maps space-separated class names of the article stylesheet to their scoped
 * names. An unknown name throws, so a typo fails the build.
 */
export function ax(...names: (string | false | null | undefined)[]): string {
  return names
    .flatMap((name) => (name ? name.split(/\s+/) : []))
    .filter(Boolean)
    .map((name) => {
      const scoped = styles[name];
      if (!scoped) throw new Error(`Unknown article class name: ${name}`);
      return scoped;
    })
    .join(" ");
}
