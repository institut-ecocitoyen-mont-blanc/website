// Measures the rhythm of the exported Comprendre articles against the targets in
// src/v2/articles/README.md ("Le style"). It reads the built pages, so run it
// after `npm run build`:
//
//   npm run report:style                 every article
//   npm run report:style -- pfas seuils  some articles
//   npm run report:style -- --examples   also print the sentences to reread
//
// The numbers point at passages to reread. They do not judge a text on their own,
// and readability comes first: a short sentence that gives a fact is fine.
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const ARTICLES = "out/v2/comprendre";

const TARGETS = {
  meanLength: 16, // words per sentence, at most
  maxLength: 25, // words in one sentence, unless it is a list
  colons: 7, // per 1 000 words, at most
  closerShare: 100 / 6, // % of paragraphs ending on a sentence under 10 words, at most
  notY: 2, // "X, pas Y" in the whole article, at most
};

const WORD = /[A-Za-zÀ-ÿœŒ0-9’'µ]+/g;
const words = (text) => text.match(WORD) ?? [];

// "…, pas une moyenne", ": un signal possible, pas de chiffre"
const NOT_Y =
  /[,:]\s+(?:et\s+)?(?:pas|non)\s+(?:un|une|le|la|les|l[’']|des|du|de|d[’']|à|au|aux|en|sur|pour|par|dans|que|ce|sa|son|ses|leur)\b/i;

function articleText(html) {
  // The standfirst, then the body up to the list of sources.
  const standfirst =
    html.match(/<p class="[^"]*__dek\b[^"]*">[\s\S]*?<\/p>/)?.[0] ?? "";
  const body = html.match(/<article\b[\s\S]*?<\/article>/)?.[0] ?? "";
  let text = `${standfirst}\n${body.replace(/<h2[^>]*id="sources"[\s\S]*$/, "")}`;
  text = text.replace(/<(script|style|template|svg)\b[\s\S]*?<\/\1>/g, "");
  text = text
    .replace(/<sup[^>]*>[\s\S]*?<\/sup>/g, "")
    .replace(/<!-- -->/g, "");
  // A glossary word is a button inside the sentence: keep its text.
  text = text.replace(
    /<span class="[^"]*__term\b[^"]*"><button[^>]*>([\s\S]*?)<\/button><\/span>/g,
    "$1",
  );
  // A link added after the last sentence ("Relire ce passage", the next
  // article) is navigation.
  text = text.replace(
    /([.!?…»)])\s*<a href="[#/][^"]*"[^>]*>[^<]*<\/a>\.?/g,
    "$1",
  );
  // The fixed labels of the format ("Le piège à éviter.", "Pas tout à fait.",
  // the titles of the "Et maintenant ?" cards).
  text = text.replace(
    /(__(?:piege|why)\b[^>]*>(?:<p>)?)<strong>[^<]*<\/strong>/g,
    "$1",
  );
  text = text.replace(/<b>[^<]*<\/b>(?=<p>)/g, "");
  // Headings, quiz and guess options, figures, tables, captions: everything
  // that is not a sentence of the article is dropped.
  text = text.replace(
    /<(h1|h2|h3|button|legend|summary|figure|table|label|output)\b[\s\S]*?<\/\1>/g,
    "\n",
  );
  text = text.replace(
    /<p class="[^"]*__(?:tag|verdict|cap)\b[^"]*">[\s\S]*?<\/p>/g,
    "\n",
  );
  text = text.replace(
    /<(p|div|section|figure|aside|ul|ol|li|details|fieldset|article|header)\b[^>]*>/g,
    "\n",
  );
  text = text.replace(/<[^>]+>/g, "");
  text = text
    .replace(
      /&nbsp;|&#x27;|&#39;|&quot;|&amp;|&lt;|&gt;/g,
      (entity) =>
        ({
          "&nbsp;": " ",
          "&#x27;": "'",
          "&#39;": "'",
          "&quot;": '"',
          "&amp;": "&",
          "&lt;": "<",
          "&gt;": ">",
        })[entity],
    )
    .replace(/[\u00a0\u202f]/g, " ");
  return text
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line) => words(line).length > 0);
}

function sentences(paragraph) {
  return (
    paragraph
      // A sentence also ends on a quotation that closes it: « … pic. » La…
      .split(/(?<=[.!?…](?:\s?»)?)\s+(?=[A-ZÉÈÀÂÎÔÇŒ«"(])/)
      .map((sentence) => sentence.trim())
      .filter((sentence) => words(sentence).length > 0)
  );
}

function measure(paragraphs) {
  const lengths = [];
  const long = [];
  const closers = [];
  const notY = [];
  let colons = 0;
  let longParagraphs = 0;

  for (const paragraph of paragraphs) {
    const list = sentences(paragraph);
    if (list.length >= 3) {
      longParagraphs += 1;
      const last = list.at(-1);
      if (words(last).length < 10) closers.push(last);
    }
    for (const sentence of list) {
      lengths.push(words(sentence).length);
      if (words(sentence).length > TARGETS.maxLength) long.push(sentence);
      colons += (sentence.match(/\s:\s/g) ?? []).length;
      if (NOT_Y.test(sentence)) notY.push(sentence);
    }
  }

  const total = lengths.reduce((sum, length) => sum + length, 0);
  const share = (count, of) => (of ? (100 * count) / of : 0);
  return {
    words: total,
    sentences: lengths.length,
    meanLength: total / lengths.length,
    shortShare: share(
      lengths.filter((length) => length <= 6).length,
      lengths.length,
    ),
    colons: (1000 * colons) / total,
    closerShare: share(closers.length, longParagraphs),
    long,
    closers,
    notY,
  };
}

const args = process.argv.slice(2);
const showExamples = args.includes("--examples");
const asked = args.filter((arg) => !arg.startsWith("--"));
// The glossary sits beside the articles but is not one.
const NOT_ARTICLES = new Set(["glossaire.html"]);
const files = (await readdir(ARTICLES))
  .filter((file) => file.endsWith(".html") && !NOT_ARTICLES.has(file))
  .filter((file) => asked.length === 0 || asked.includes(file.slice(0, -5)))
  .sort();

if (files.length === 0) {
  console.error(
    `No article found in ${ARTICLES}. Run \`npm run build\` first.`,
  );
  process.exit(1);
}

const flag = (ok) => (ok ? "  " : "! ");
for (const file of files) {
  const html = await readFile(path.join(ARTICLES, file), "utf8");
  const m = measure(articleText(html));
  console.log(
    `\n${file.slice(0, -5)} (${m.words} mots, ${m.sentences} phrases)`,
  );
  console.log(
    `${flag(m.meanLength <= TARGETS.meanLength)}longueur moyenne      ${m.meanLength.toFixed(1)} mots (cible ≤ ${TARGETS.meanLength})`,
  );
  console.log(
    `${flag(m.long.length === 0)}phrases de > ${TARGETS.maxLength} mots  ${m.long.length} (cible 0, sauf énumération)`,
  );
  console.log(`  phrases de ≤ 6 mots   ${m.shortShare.toFixed(0)} %`);
  console.log(
    `${flag(m.colons <= TARGETS.colons)}deux-points           ${m.colons.toFixed(1)} pour 1 000 mots (cible ≤ ${TARGETS.colons})`,
  );
  console.log(
    `${flag(m.closerShare <= TARGETS.closerShare)}chutes courtes        ${m.closerShare.toFixed(0)} % des paragraphes (cible ≤ ${TARGETS.closerShare.toFixed(0)} %)`,
  );
  console.log(
    `${flag(m.notY.length <= TARGETS.notY)}« X, pas Y »          ${m.notY.length} (cible ≤ ${TARGETS.notY})`,
  );
  if (showExamples) {
    for (const sentence of m.long) console.log(`    longue : ${sentence}`);
    for (const sentence of m.closers) console.log(`    chute : ${sentence}`);
    for (const sentence of m.notY) console.log(`    pas Y : ${sentence}`);
  }
}
