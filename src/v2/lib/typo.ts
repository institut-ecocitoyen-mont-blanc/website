const NBSP = " ";

/**
 * French spacing: binds « » ? ! : ; to the word they belong to, so a line never
 * starts with a lone punctuation mark.
 */
export const fr = (text: string) =>
  text.replace(/ ([?!:;»])/g, `${NBSP}$1`).replace(/« /g, `«${NBSP}`);
